import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { after, before, test } from 'node:test';
import express from 'express';
import jwt from 'jsonwebtoken';
import db from '../src/config/db.js';
import articulosRoutes from '../src/routes/articulos.routes.js';

const clave = randomBytes(32).toString('hex');
const claveAnterior = process.env.JWT_SECRET;
const ejecutarOriginal = db.execute;
const articulos = [
    { id: 11, comprador_id: 1, titulo: 'Compra uno' },
    { id: 22, comprador_id: 2, titulo: 'Compra dos' }
];
let servidor;
let baseUrl;

before(async () => {
    process.env.JWT_SECRET = clave;
    db.execute = async (sql, params) => {
        if (sql.includes('FROM usuarios WHERE id = ?')) {
            return [[{ id: params[0], esta_activo: 1, rol: 'USUARIO' }]];
        }
        if (sql.includes('FROM articulos a') && sql.includes('WHERE a.comprador_id = ?')) {
            return [articulos
                .filter((articulo) => articulo.comprador_id === params[0])
                .map(({ comprador_id, ...articulo }) => articulo)];
        }
        if (sql.includes('FROM articulos a') && sql.includes('WHERE a.id = ?')) {
            return [articulos.filter((articulo) => articulo.id === Number(params[0]))];
        }
        if (sql.includes('FROM fotos WHERE articulo_id = ?')) {
            return [[{ id: params[0], imagen: 'imagen.jpg' }]];
        }
        throw new Error(`Consulta inesperada: ${sql}`);
    };
    const app = express();
    app.use('/api/articulos', articulosRoutes);
    servidor = await new Promise((resolve) => {
        const instancia = app.listen(0, '127.0.0.1', () => resolve(instancia));
    });
    baseUrl = `http://127.0.0.1:${servidor.address().port}/api/articulos/comprados`;
});

after(async () => {
    if (servidor) await new Promise((resolve, reject) => servidor.close((error) => error ? reject(error) : resolve()));
    db.execute = ejecutarOriginal;
    if (claveAnterior === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = claveAnterior;
    await db.end();
});

test('requiere autenticación', async () => {
    const respuesta = await fetch(baseUrl);
    assert.equal(respuesta.status, 401);
});

test('el detalle público no revela la identidad del comprador', async () => {
    const respuesta = await fetch(`${baseUrl.replace('/comprados', '')}/11`);
    assert.equal(respuesta.status, 200);
    const articulo = await respuesta.json();
    assert.equal(articulo.id, 11);
    assert.equal(Object.hasOwn(articulo, 'comprador_id'), false);
});

test('solo devuelve las compras del token, incluso si se solicita otro comprador', async () => {
    for (const id of [1, 2]) {
        const token = jwt.sign({ id }, clave);
        const respuesta = await fetch(`${baseUrl}?comprador_id=${id === 1 ? 2 : 1}`, {
            headers: { Authorization: token }
        });
        assert.equal(respuesta.status, 200);
        assert.equal(respuesta.headers.get('cache-control'), 'private, no-store');
        const resultado = await respuesta.json();
        assert.deepEqual(resultado.map((articulo) => articulo.id), [id === 1 ? 11 : 22]);
        assert.equal(resultado[0].fotos[0].imagen, 'imagen.jpg');
    }
});

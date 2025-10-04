import sqlite3 from 'sqlite3'
import { open } from 'sqlite'
import path from 'path';
import { fileURLToPath } from 'url';


export async function openDb() {
  if (!process.env.DB_PATH) {
    throw new Error("A variável de ambiente DB_PATH não está definida no arquivo .env");
  }

  console.log("CONECTANDO AO BANCO DE DADOS EM:", process.env.DB_PATH);
  return open({
    filename: process.env.DB_PATH, // <-- SOLUÇÃO AQUI
    driver: sqlite3.Database
  });
}
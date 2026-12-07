-- Execute uma vez no banco atual (preserva os dados existentes).
BEGIN;
CREATE TABLE IF NOT EXISTS biblioteca (id_cliente INT NOT NULL REFERENCES clientes(id_cliente) ON DELETE CASCADE, id_jogo INT NOT NULL REFERENCES jogos(id_jogo) ON DELETE CASCADE, criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY (id_cliente,id_jogo));
CREATE TABLE IF NOT EXISTS favoritos (id_cliente INT NOT NULL REFERENCES clientes(id_cliente) ON DELETE CASCADE, id_jogo INT NOT NULL REFERENCES jogos(id_jogo) ON DELETE CASCADE, criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY (id_cliente,id_jogo));
COMMIT;

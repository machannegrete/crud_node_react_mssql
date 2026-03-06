 -- CREATE DATABASE webstore;

-- USE webstore;

-- DROP TABLE IF EXISTS products;

-- CREATE TABLE products (
--   id INT IDENTITY(1,1) PRIMARY KEY,
--   name VARCHAR(100),
--   price DECIMAL(10, 2),
--   quantity INT,
--   description TEXT
-- );
CREATE TABLE customers (
id int IDENTITY PRIMARY KEY NOT NULL,
documents VARCHAR (20) UNIQUE NOT NULL,
primatyName VARCHAR(20) NOT NULL,
lastname VARCHAR(20) NOT NULL,
email VARCHAR(50),
cellphone VARCHAR(20),
address VARCHAR(50),
)
;



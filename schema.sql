CREATE DATABASE studentmanagement;

USE studentmanagement;

CREATE TABLE students (
    id VARCHAR(70) PRIMARY KEY ,
    password VARCHAR(50) NOT NULL,
    name VARCHAR(100),
    email VARCHAR(100),
    course VARCHAR(100),
    age INT
);
SHOW TABLES;
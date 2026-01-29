create TABLE usersData(
    id SERIAL PRIMARY KEY,
    name VARCHAR(255),
    surname VARCHAR(255),
    login VARCHAR(255),
    password VARCHAR(255),
    jobTitle VARCHAR(255),
    number VARCHAR(255)
);


create TABLE techSupportsData(
    id SERIAL PRIMARY KEY,
    name VARCHAR(255),
    surname VARCHAR(255),
    login VARCHAR(255),
    password VARCHAR(255),
    phone VARCHAR(255)
);


create TABLE rootData(
    id SERIAL PRIMARY KEY,
    login VARCHAR(255),
    password VARCHAR(255)
);


CREATE TABLE Applications (
  id SERIAL PRIMARY KEY,
  place VARCHAR(50),
  type VARCHAR(50),
  priority VARCHAR(50),
  number VARCHAR(50),
  message TEXT,
  name TEXT,
  surname TEXT,
  date VARCHAR(50),
  applicationid INT DEFAULT (random() * 5000)::INT
);



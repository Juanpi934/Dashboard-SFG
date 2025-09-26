-- Crear tabla de agentes
CREATE TABLE agents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

-- Crear tabla de campañas
CREATE TABLE campaigns (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

-- Crear tabla de llamadas
CREATE TABLE calls (
    id INT AUTO_INCREMENT PRIMARY KEY,
    call_date DATE NOT NULL,
    agent_id INT NOT NULL,
    campaign_id INT NOT NULL,
    outcome_id INT NOT NULL, -- 1: Venta, 2: Contacto, 3: No contacto
    FOREIGN KEY (agent_id) REFERENCES agents(id),
    FOREIGN KEY (campaign_id) REFERENCES campaigns(id)
);

-- Crear tabla de snapshots
CREATE TABLE snapshots (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    created_by VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    filters JSON,
    metrics JSON
);

-- Insertar datos de ejemplo
INSERT INTO agents (name) VALUES ('Juan'), ('Maria'), ('Pedro');
INSERT INTO campaigns (name) VALUES ('Campaña A'), ('Campaña B');

INSERT INTO calls (call_date, agent_id, campaign_id, outcome_id)
VALUES 
('2025-09-25', 1, 1, 1),
('2025-09-25', 2, 1, 2),
('2025-09-25', 3, 2, 3),
('2025-09-26', 1, 1, 1),
('2025-09-26', 2, 2, 2),
('2025-09-26', 3, 2, 1);

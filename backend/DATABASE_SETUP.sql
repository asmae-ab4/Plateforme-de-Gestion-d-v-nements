-- Script SQL pour créer les bases de données nécessaires
-- Exécuter ce script dans MySQL avant de démarrer les services

-- Base de données pour le service Utilisateur
CREATE DATABASE IF NOT EXISTS jee_user;
USE jee_user;

-- Base de données pour le service Événement
CREATE DATABASE IF NOT EXISTS jee_event;
USE jee_event;

-- Base de données pour le service Réservation
CREATE DATABASE IF NOT EXISTS jee_reservation;
USE jee_reservation;

-- Base de données pour le service Paiement
CREATE DATABASE IF NOT EXISTS jee_payment;
USE jee_payment;

-- Base de données pour le service Notification
CREATE DATABASE IF NOT EXISTS jee_notification;
USE jee_notification;

-- Note: Les tables seront créées automatiquement par Hibernate avec ddl-auto: update

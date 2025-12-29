# 🔧 Guide de Dépannage

## ❌ Problème : "Erreur de connexion" dans le Frontend

### Symptômes
- Le frontend est accessible sur http://localhost:4200
- L'erreur "Erreur de connexion" apparaît lors de la connexion
- Les services backend sont démarrés

### Solutions

#### 1. Vérifier que tous les services backend sont actifs

```powershell
# Vérifier les ports
Test-NetConnection localhost -Port 8080  # API Gateway
Test-NetConnection localhost -Port 8081  # User Service
Test-NetConnection localhost -Port 8761  # Eureka
```

#### 2. Vérifier la console du navigateur

Ouvrez la console du navigateur (F12) et vérifiez :
- Erreurs CORS
- Erreurs de réseau
- Messages d'erreur détaillés

#### 3. Tester l'API directement

```powershell
# Test d'inscription
$body = @{
    username = "testuser"
    email = "test@example.com"
    password = "password123"
    role = "USER"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:8080/api/auth/register" `
    -Method POST `
    -ContentType "application/json" `
    -Body $body
```

#### 4. Vérifier CORS

Si vous voyez des erreurs CORS dans la console :
- Vérifiez que `CorsConfig.java` est bien chargé
- Vérifiez que l'API Gateway est redémarré après les modifications

#### 5. Créer un utilisateur de test

Si vous n'avez pas encore d'utilisateur, créez-en un via l'API :

```powershell
$body = @{
    username = "testuser"
    email = "test@example.com"
    password = "password123"
    role = "USER"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:8080/api/auth/register" `
    -Method POST `
    -ContentType "application/json" `
    -Body $body
```

Puis connectez-vous avec :
- Username: `testuser`
- Password: `password123`

## 🔍 Vérifications Rapides

### Services Backend
```powershell
# Vérifier tous les services
$ports = @(8761, 8888, 8080, 8081, 8082, 8083, 8084, 8085)
foreach ($port in $ports) {
    $result = Test-NetConnection localhost -Port $port -InformationLevel Quiet -WarningAction SilentlyContinue
    Write-Host "Port $port : $(if ($result) { 'ACTIF' } else { 'INACTIF' })"
}
```

### API Gateway
```powershell
# Tester l'API Gateway
Invoke-WebRequest -Uri "http://localhost:8080/api/events/public/all" -Method GET
```

### Frontend
- Ouvrez http://localhost:4200
- Ouvrez la console (F12)
- Vérifiez les erreurs réseau dans l'onglet "Network"

## 🐛 Erreurs Courantes

### "CORS policy: No 'Access-Control-Allow-Origin'"
**Solution :** Redémarrer l'API Gateway après les modifications CORS

### "Network Error" ou "Failed to fetch"
**Solution :** Vérifier que l'API Gateway est accessible sur le port 8080

### "401 Unauthorized"
**Solution :** Vérifier les identifiants ou créer un nouveau compte

### "Invalid credentials"
**Solution :** Créer un nouveau compte ou vérifier le mot de passe

## 📝 Logs Utiles

### Vérifier les logs de l'API Gateway
Regardez la fenêtre de commande de l'API Gateway pour voir les requêtes entrantes.

### Vérifier les logs du User Service
Regardez la fenêtre de commande du User Service pour voir les erreurs d'authentification.

## ✅ Test Complet

1. **Créer un compte** via l'interface ou l'API
2. **Se connecter** avec les identifiants créés
3. **Vérifier** que le token est stocké dans localStorage
4. **Accéder** aux événements


# 🔄 Redémarrer l'API Gateway

## ⚠️ Problème : "Http failure response: 0 Unknown Error"

Cette erreur indique que le frontend ne peut pas communiquer avec l'API Gateway. Cela peut être dû à :
- L'API Gateway n'a pas été redémarré après les modifications CORS
- Un problème de configuration CORS

## ✅ Solution : Redémarrer l'API Gateway

### Méthode 1 : Redémarrer manuellement

1. **Fermez la fenêtre PowerShell de l'API Gateway** (celle qui affiche les logs)

2. **Ouvrez une nouvelle fenêtre PowerShell** et exécutez :

```powershell
cd C:\Users\Hp\Downloads\JEE1\backend\api-gateway
$env:PATH = "$env:USERPROFILE\maven\apache-maven-3.9.9\bin;$env:PATH"
mvn spring-boot:run
```

3. **Attendez** que l'API Gateway démarre complètement (vous verrez "Started ApiGatewayApplication")

4. **Actualisez la page** du navigateur (F5)

### Méthode 2 : Redémarrer tous les services

Si le problème persiste, redémarrez tous les services :

1. **Fermez toutes les fenêtres** des services backend

2. **Redémarrez tous les services** :

```powershell
cd C:\Users\Hp\Downloads\JEE1
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process -Force
.\start-backend.ps1
```

3. **Attendez** que tous les services démarrent (environ 2-3 minutes)

4. **Vérifiez** que tous les services sont actifs :

```powershell
$ports = @(8761, 8888, 8080, 8081, 8082, 8083, 8084, 8085)
foreach ($port in $ports) {
    $result = Test-NetConnection localhost -Port $port -InformationLevel Quiet -WarningAction SilentlyContinue
    Write-Host "Port $port : $(if ($result) { 'ACTIF' } else { 'INACTIF' })"
}
```

## 🔍 Vérification

Après le redémarrage, testez dans le navigateur :

1. **Ouvrez la console** (F12)
2. **Allez dans l'onglet Network**
3. **Essayez de vous inscrire** ou de vous connecter
4. **Vérifiez** les requêtes vers `http://localhost:8080/api/auth/register` ou `/login`

Si vous voyez toujours des erreurs CORS, vérifiez que :
- L'API Gateway est bien redémarré
- Les headers CORS sont présents dans la réponse (onglet Network > Headers)

## 📝 Note

L'erreur "0 Unknown Error" peut aussi indiquer :
- Le navigateur bloque la requête avant qu'elle n'atteigne le serveur (CORS)
- Un problème de réseau local
- Un firewall qui bloque la connexion

Dans ce cas, redémarrer l'API Gateway résout généralement le problème.


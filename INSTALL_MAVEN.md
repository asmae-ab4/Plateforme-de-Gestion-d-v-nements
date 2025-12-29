# 🔧 Installation de Maven

## Problème
Maven (`mvn`) n'est pas installé ou n'est pas dans le PATH, ce qui empêche le démarrage des services backend.

## ✅ Solution Rapide : Installation avec Chocolatey (Recommandé)

Si vous avez Chocolatey installé :

```powershell
choco install maven
```

## 📥 Installation Manuelle

### Étape 1 : Télécharger Maven

1. Allez sur : https://maven.apache.org/download.cgi
2. Téléchargez le fichier **apache-maven-3.9.x-bin.zip** (version récente)
3. Extrayez-le dans un dossier, par exemple : `C:\Program Files\Apache\maven`

### Étape 2 : Configurer les Variables d'Environnement

1. Ouvrez **Paramètres système** → **Variables d'environnement**
2. Dans **Variables système**, trouvez `Path` et cliquez sur **Modifier**
3. Cliquez sur **Nouveau** et ajoutez le chemin vers le dossier `bin` de Maven :
   ```
   C:\Program Files\Apache\maven\bin
   ```
4. Créez une nouvelle variable système `JAVA_HOME` (si elle n'existe pas) :
   - Nom : `JAVA_HOME`
   - Valeur : `C:\Program Files\Java\jdk-17` (ou le chemin vers votre JDK)
5. Créez une nouvelle variable système `MAVEN_HOME` :
   - Nom : `MAVEN_HOME`
   - Valeur : `C:\Program Files\Apache\maven`
6. Cliquez sur **OK** pour sauvegarder

### Étape 3 : Vérifier l'Installation

Ouvrez un **nouveau** PowerShell ou CMD et exécutez :

```powershell
mvn -version
```

Vous devriez voir quelque chose comme :
```
Apache Maven 3.9.x
Maven home: C:\Program Files\Apache\maven
Java version: 17.0.x
```

## 🚀 Alternative : Utiliser un IDE

Si vous utilisez IntelliJ IDEA ou Eclipse, vous pouvez :
1. Ouvrir le projet dans l'IDE
2. L'IDE utilisera son propre Maven intégré
3. Démarrer les services depuis l'IDE

## ⚡ Solution Rapide Temporaire

Si vous voulez tester rapidement sans installer Maven globalement, vous pouvez utiliser un Maven portable ou installer Maven via un gestionnaire de paquets.

## 📝 Après l'Installation

Une fois Maven installé :
1. **Fermez toutes les fenêtres de commande** ouvertes
2. **Rouvrez** un nouveau PowerShell/CMD
3. Exécutez à nouveau : `start-backend.bat`


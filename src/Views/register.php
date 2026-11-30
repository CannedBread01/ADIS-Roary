<?php
	if(isset($_GET["name"])){
		error_log("Register submitted: " . print_r($_GET, true));
	}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <link rel="stylesheet" href="../style.css">
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Register</title>
  <link rel="manifest" href="/manifest.json">
  <link rel="icon" href="../icons/logo.png" type="image/gif" sizes="16x16">
</head>
<body>
<div class="container">

  <?php require 'Components/header.php'; ?>

  <div class="main-content">
    <div class="centered">
      <div class="plus br"></div>
      <div class="plus bl"></div>
      <div class="plus tr"></div>
      <div class="plus tl"></div>

      <h1>CREATE AN ACCOUNT</h1>
      <div class="flex-container"> <!-- form container -->
        <span class="vertical status-bar-normal" id="status_bar">//:READY</span>

        <form id="form_register" action="/registerUser" novalidate method="post">
          <div class="border-panel flex-container input-wrapper username-input">
            <label for="name">[USR]</label>
            <input type="text" name="name" id="name" required pattern="[A-Za-z0-9]+" autocomplete="username">
          </div>
          <br>
          <div class="border-panel flex-container input-wrapper username-input">
            <label for="pwd_original">[PWD]</label>
            <input type="password" name="pwd_original" id="pwd_original" required minlength="12" autocomplete="new-password">
          </div>
          <br>
          <div class="border-panel flex-container input-wrapper username-input">
            <label for="pwd_confirm">[PWD]</label>
            <input type="password" name="pwd_confirm" id="pwd_confirm" required minlength="12" autocomplete="new-password">
          </div>
          <br>
          <input type="submit" value="CREATE ACCOUNT">
          <p class="decor-font">()()(())()((((())()((()()()(()(())((()())(())))()()(</p>
          <span>Already have an account?</span> <a href="/login.php">Log in here</a>
        </form>
      </div>
    </div>

  </div>
    <?php require 'Components/footer.php'; ?>
</div>
<script src="../src/script_registration.js"></script>
<script src="../src/utils.js"></script>
</body>
</html>
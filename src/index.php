<?php

// Security configuration
ini_set('session.use_strict_mode', '1');
ini_set('session.use_only_cookies', '1');
ini_set('session.use_trans_sid', '0');

// Configure the session cookie
session_name('app_session');

session_set_cookie_params([
    'lifetime' => 0,
    'path' => '/',
    'secure' => true,
    'httponly' => true,
    'samesite' => 'Lax'
]);

session_start();

$request = ['path' => parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), 'method' => $_SERVER['REQUEST_METHOD']];

error_log("Request: " . json_encode($request));

if ($request['path'] === '/api/posts') {
    require __DIR__ . '/Controllers/ApiController.php';
    ApiController::posts($request['method']);
    exit;
}

switch($request){
    case ['path' => '/', 'method' => 'GET']:
        require __DIR__ . '/Controllers/GeneralController.php';
        GeneralController::displayHomepage();
        break;
    case ['path' => '/homepage', 'method' => 'GET']:
        require __DIR__ . '/Controllers/GeneralController.php';
        GeneralController::displayHomepage();
        break;
    case ['path' => '/register.php', 'method' => 'GET']:
        require __DIR__ . '/Controllers/AuthenticationController.php';
        AuthenticationController::displayRegisterPage();
        break;
    case ['path' => '/login.php', 'method' => 'GET']:
        require __DIR__ . '/Controllers/AuthenticationController.php';
        AuthenticationController::displayLoginPage();
        break;
    case ['path' => '/loginUser', 'method' => 'POST']:
        require __DIR__ . '/Controllers/AuthenticationController.php';
        AuthenticationController::loginUser();
        break;
    case ['path' => '/registerUser', 'method' => 'POST']:
        require __DIR__ . '/Controllers/AuthenticationController.php';
        AuthenticationController::registerUser();
        break;
    case ['path' => '/logoutUser', 'method' => 'POST']:
        require __DIR__ . '/Controllers/AuthenticationController.php';
        AuthenticationController::logoutUser();
    case ['path' => '/deleteUser', 'method' => 'POST']:
        require __DIR__ . '/Controllers/AuthenticationController.php';
        AuthenticationController::deleteUser();
        break;
    case ['path' => '/postRoar', 'method' => 'POST']:
        require __DIR__ . '/Controllers/RoarController.php';
        RoarController::postRoar();
        break;
    case ['path' => '/roars', 'method' => 'GET']:
        require __DIR__ . '/Controllers/RoarController.php';
        RoarController::getAllRoars();
        break;
    case ['path' => '/deleteRoars', 'method' => 'POST']:
            require __DIR__ . '/Controllers/RoarController.php';
            RoarController::deleteAllUserRoars();
            break;
    default:
        require __DIR__ . '/Controllers/GeneralController.php';
        GeneralController::display404Page();
        break;
}
?>

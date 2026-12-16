<?php
require_once __DIR__ . '/../Models/Roar.php';

class ApiController{

    public static function posts($method){
        header('Content-Type: application/json; charset=utf-8');

        if (!isset($_SESSION['username'])) {
            http_response_code(401);
            echo json_encode(['error' => 'unauthorized']);
            exit;
        }

        switch ($method) {
            case 'GET':
                self::getPosts();
                break;
            case 'POST':
                self::createPost();
                break;
            default:
                header('Allow: GET, POST');
                http_response_code(405);
                echo json_encode(['error' => 'method not allowed']);
        }
    }

    private static function getPosts(){
        $roars = array_map(
            fn($roar) => $roar + ['own' => $roar['username'] === $_SESSION['username']],
            Roar::getAllRoars()
        );
        http_response_code(200);
        echo json_encode($roars);
    }

    private static function createPost(){
        $data = json_decode(file_get_contents('php://input'), true);
        $content = $data['content'] ?? null;

        if (!is_string($content) || trim($content) === '' || mb_strlen($content) > 280) {
            http_response_code(400);
            echo json_encode(['error' => 'invalid content']);
            return;
        }

        try {
            Roar::createRoar($_SESSION['username'], $content);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'could not create roar']);
            return;
        }

        http_response_code(201);
        echo json_encode(['success' => true]);
    }
}
?>

<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function responder(int $status, bool $success, string $message): never {
    http_response_code($status);
    echo json_encode(['success' => $success, 'message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    responder(405, false, 'Método não permitido.');
}

$nome = trim((string)($_POST['nome'] ?? ''));
$email = trim((string)($_POST['email'] ?? ''));
$mensagem = trim((string)($_POST['mensagem'] ?? ''));

if ($nome === '' || $email === '' || $mensagem === '') {
    responder(422, false, 'Preencha seu nome, e-mail e mensagem.');
}
if (mb_strlen($nome) > 100 || mb_strlen($email) > 254 || mb_strlen($mensagem) > 3000) {
    responder(422, false, 'Um ou mais campos excedem o tamanho permitido.');
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    responder(422, false, 'Informe um endereço de e-mail válido.');
}

// A variável de ambiente permite trocar o destinatário sem editar o código.
$destinatario = getenv('PORTFOLIO_CONTACT_EMAIL') ?: 'buzzikaua@gmail.com';
if (!$destinatario || !filter_var($destinatario, FILTER_VALIDATE_EMAIL)) {
    responder(503, false, 'O formulário ainda não está conectado ao e-mail. Configure PORTFOLIO_CONTACT_EMAIL no servidor.');
}

$assunto = 'Contato pelo portfólio KauãOS';
$corpo = "Nome: {$nome}\nE-mail: {$email}\n\nMensagem:\n{$mensagem}";
$cabecalhos = ['From' => $destinatario, 'Reply-To' => $email, 'Content-Type' => 'text/plain; charset=UTF-8'];
$enviado = mail($destinatario, $assunto, $corpo, $cabecalhos);

if (!$enviado) {
    responder(500, false, 'Não foi possível enviar agora. Tente novamente mais tarde.');
}
responder(200, true, 'Mensagem enviada com sucesso. Obrigado pelo contato!');

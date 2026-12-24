<?php

// Define some constants
define("RECIPIENT_NAME", "SHREE KARNI UNIVERSE COLLEGE");
define("RECIPIENT_EMAIL", "kkarniuniverse@gmail.com");


// Read the form values
$success = false;

$senderName = isset($_POST['full_name']) ? trim($_POST['full_name']) : "";
$dob = isset($_POST['dob']) ? trim($_POST['dob']) : "";
$gender = isset($_POST['gender']) ? trim($_POST['gender']) : "";
$senderPhone = isset($_POST['mobile']) ? trim($_POST['mobile']) : "";
$senderEmail = isset($_POST['email']) ? trim($_POST['email']) : "";

$fatherName = isset($_POST['father_name']) ? trim($_POST['father_name']) : "";
$motherName = isset($_POST['mother_name']) ? trim($_POST['mother_name']) : "";
$parentMobile = isset($_POST['parent_mobile']) ? trim($_POST['parent_mobile']) : "";

$address = isset($_POST['address']) ? trim($_POST['address']) : "";
$city = isset($_POST['city']) ? trim($_POST['city']) : "";
$state = isset($_POST['state']) ? trim($_POST['state']) : "";
$pincode = isset($_POST['pincode']) ? trim($_POST['pincode']) : "";

$qualification = isset($_POST['qualification']) ? trim($_POST['qualification']) : "";
$tenthBoard = isset($_POST['tenth_board']) ? trim($_POST['tenth_board']) : "";
$tenthPercentage = isset($_POST['tenth_percentage']) ? trim($_POST['tenth_percentage']) : "";

$twelfthBoard = isset($_POST['twelfth_board']) ? trim($_POST['twelfth_board']) : "";
$twelfthPercentage = isset($_POST['twelfth_percentage']) ? trim($_POST['twelfth_percentage']) : "";

$graduationDetails = isset($_POST['graduation_details']) ? trim($_POST['graduation_details']) : "";
$programme = isset($_POST['programme']) ? trim($_POST['programme']) : "";
$session = isset($_POST['session']) ? trim($_POST['session']) : "";

$transactionId = isset($_POST['transaction_id']) ? trim($_POST['transaction_id']) : "";
$paymentMethod = isset($_POST['payment_method']) ? trim($_POST['payment_method']) : "";


// Check required fields
if (
    empty($senderName) ||
    empty($dob) ||
    empty($gender) ||
    empty($senderPhone) ||
    empty($senderEmail) ||
    empty($fatherName) ||
    empty($motherName) ||
    empty($parentMobile) ||
    empty($address) ||
    empty($city) ||
    empty($state) ||
    empty($pincode) ||
    empty($qualification) ||
    empty($programme) ||
    empty($session) ||
    empty($transactionId) ||
    empty($paymentMethod) ||
    !isset($_POST['declaration'])
) {
    exit("Please fill all required fields.");
}


// Validate email and mobile
if (
    !filter_var($senderEmail, FILTER_VALIDATE_EMAIL) ||
    !preg_match("/^[0-9]{10}$/", $senderPhone) ||
    !preg_match("/^[0-9]{10}$/", $parentMobile)
) {
    exit("Please enter valid details.");
}


// Read uploaded files
$fileFields = [
    "photo",
    "tenth_marksheet",
    "twelfth_marksheet",
    "id_proof",
    "graduation_marksheet",
    "payment_screenshot"
];

$attachments = [];

foreach ($fileFields as $field) {

    if (!isset($_FILES[$field]) || $_FILES[$field]['error'] == UPLOAD_ERR_NO_FILE) {
        continue;
    }

    if ($_FILES[$field]['error'] != UPLOAD_ERR_OK) {
        exit("File upload failed: " . $field);
    }

    if ($_FILES[$field]['size'] > 5 * 1024 * 1024) {
        exit("File size should not exceed 5 MB.");
    }

    $fileType = mime_content_type($_FILES[$field]['tmp_name']);

    $allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp",
        "application/pdf"
    ];

    if (!in_array($fileType, $allowedTypes)) {
        exit("Invalid file format: " . $field);
    }

    $attachments[] = [
        "path" => $_FILES[$field]['tmp_name'],
        "name" => basename($_FILES[$field]['name']),
        "type" => $fileType
    ];
}


// Check required documents
$requiredFiles = [
    "photo",
    "tenth_marksheet",
    "id_proof",
    "payment_screenshot"
];

foreach ($requiredFiles as $field) {
    if (!isset($_FILES[$field]) || $_FILES[$field]['error'] != UPLOAD_ERR_OK) {
        exit("Please upload all required documents.");
    }
}


// Recipient
$recipient = RECIPIENT_EMAIL;


// Email subject
$subject = "New Admission Application - " . $senderName;


// Email message
$msgBody = "

NEW ADMISSION APPLICATION

PERSONAL DETAILS

Full Name: $senderName
Date of Birth: $dob
Gender: $gender
Mobile: $senderPhone
Email: $senderEmail

Father's Name: $fatherName
Mother's Name: $motherName
Parent Mobile: $parentMobile

Address: $address
City: $city
State: $state
Pincode: $pincode


ACADEMIC DETAILS

Qualification: $qualification

10th Board: $tenthBoard
10th Percentage: $tenthPercentage

12th Board: $twelfthBoard
12th Percentage: $twelfthPercentage

Graduation Details: $graduationDetails

Programme: $programme
Admission Session: $session


PAYMENT DETAILS

Transaction ID: $transactionId
Payment Method: $paymentMethod

Declaration: Accepted


SHREE KARNI UNIVERSE COLLEGE

";


// Email headers
$boundary = md5(time());

$headers = "From: " . RECIPIENT_NAME . "\r\n";
$headers .= "Reply-To: " . $senderEmail . "\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: multipart/mixed; boundary=\"$boundary\"";


// Create email body
$emailBody = "--$boundary\r\n";
$emailBody .= "Content-Type: text/plain; charset=UTF-8\r\n\r\n";
$emailBody .= $msgBody . "\r\n";


// Attach uploaded documents
foreach ($attachments as $file) {

    $fileContent = chunk_split(base64_encode(file_get_contents($file['path'])));

    $emailBody .= "--$boundary\r\n";
    $emailBody .= "Content-Type: " . $file['type'] . "; name=\"" . $file['name'] . "\"\r\n";
    $emailBody .= "Content-Disposition: attachment; filename=\"" . $file['name'] . "\"\r\n";
    $emailBody .= "Content-Transfer-Encoding: base64\r\n\r\n";
    $emailBody .= $fileContent . "\r\n";
}

$emailBody .= "--$boundary--";


// Send email
$success = mail($recipient, $subject, $emailBody, $headers);


// Check if email sent successfully
if ($success) {

    echo "<script>
        alert('Your admission application has been submitted successfully!');
        window.location.href='../admission.html';
    </script>";

} else {

    echo "<script>
        alert('Unable to submit application. Please try again later.');
        history.back();
    </script>";

}

?>
<?php

// Define some constants
define( "RECIPIENT_NAME", "SHREE KARNI UNIVERSE COLLEGE" );
define( "RECIPIENT_EMAIL", "kkarniuniverse@gmail.com" );


// Read the form values
$success = false;
$senderName = isset( $_POST['name'] ) ? preg_replace( "/[^\s\S\.\-\_\@a-zA-Z0-9]/", "", $_POST['name'] ) : "";
$senderPhone = isset( $_POST['mobile'] ) ? preg_replace( "/[^\s\S\.\-\_\@a-zA-Z0-9]/", "", $_POST['mobile'] ) : "";
$senderEmail = isset( $_POST['email'] ) ? preg_replace( "/[^\.\-\_\@a-zA-Z0-9]/", "", $_POST['email'] ) : "";
$subject = isset( $_POST['subject'] ) ? preg_replace( "/[^\s\S\.\-\_\@a-zA-Z0-9]/", "", $_POST['subject'] ) : "";
$message = isset( $_POST['message'] ) ? preg_replace( "/(From:|To:|BCC:|CC:|Subject:|Content-Type:)/", "", $_POST['message'] ) : "";

// If all values exist, send the email
if ( $senderName && $senderEmail && $senderPhone && $subject && $message ) {
  $recipient = RECIPIENT_NAME . " <" . RECIPIENT_EMAIL . ">";
  $headers = "From: " . $senderName . "";
  $msgBody = " Email: ". $senderEmail . " Phone: ". $senderPhone . " Subject: ". $subject . " Message: " . $message . "";
  $success = mail( $recipient, $headers, $msgBody );

  echo "<script>alert('Your message has been successfully submitted. Thank you!');</script>";
  echo "<script>document.location.href='../contact.html'</script>";
}

else{
  echo "<script>alert('Message was not Send');</script>";
  echo "<script>document.location.href='../contact.html'</script>";
}

?>
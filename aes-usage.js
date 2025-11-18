// Basic usage
const encrypted = AESUtils.encrypt("Hello World!", "mysecretkey12345");
const decrypted = AESUtils.decrypt(encrypted, "mysecretkey12345");

// Advanced usage with different key sizes
const aes128 = new AES("16bytekey......."); // 16 bytes
const aes192 = new AES("24bytekey............."); // 24 bytes  
const aes256 = new AES("32bytekey........................"); // 32 bytes

// Working with bytes directly
const aes = new AES("mysecretkey12345");
const encryptedBytes = aes.encrypt("Hello");
const decryptedBytes = aes.decrypt(encryptedBytes);
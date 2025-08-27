let i = 1;
console.log("Scanning subnet: 192.168.20.0/24");
console.log("--------------------------------------");
for (i; i <= 254; i++) {
  console.log(`192.168.20.${i} is currently offline`);
}

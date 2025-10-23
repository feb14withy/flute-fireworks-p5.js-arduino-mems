int memsReading;

void setup() {
  Serial.begin(9600);

}

void loop() {
  memsReading = analogRead(A0);

  if(memsReading == 0){
    memsReading = 999;
  }

  Serial.println(memsReading);
  
  delay(200);

}

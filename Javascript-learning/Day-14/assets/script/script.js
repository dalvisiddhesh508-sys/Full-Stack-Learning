let myPet = getPetName();
console.log(myPet);
let animal;
switch (petType) {
  case "dog":
    animal = "DOG";
    break;
  case "cat":
    animal = "CAT";
    break;

  default:
    break;
}

function getMaxValue(){
  let min = 0;
  console.log('min',min)
 return count;
}
let count = 0;
while (count < 10) {
  console.log(count++);
}
console.log('getMaxValue',getMaxValue());



let pet = {
  name: 'teju',
  owner:'nikita',
  type:'dog',
  getOwner:(owner)=>{
    return this.owner;
  },
  getType: function(){
    return this.type;
  },
  getOwner2: function(){
    return this.owner;
  },
  document:{
    lic:"123"
  },
  food:['veg','non-veg'],
  "sr-no":123,
  "@breed":'indi'
}

function add (num1,num2){
 return num1 + num2;
}
let add2 = (num1,num2)=>{
  return num1 + num2;
}
console.log('pet.getType',pet.getType())
console.log('pet.getOwner',pet.getOwner())
console.log('pet.getOwner2',pet.getOwner2())
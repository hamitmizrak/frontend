// console.log("Console Log");
// console.info("Console Info");
// console.warn("Console Warning");
// console.error("Console Error");

// alert("Javascript1");
// window.alert('Javascript2');

// üğşçöÜĞŞÇÖİ kullanma
// _ veya $ başlayabilirsiniz

///////////////////////////////////////////////
// Variable
//var $_data
// var data1 = 15;
// var data2 = 4;

// var topla = data1 + data2;
//console.log('Toplam: ' + (data1 + data2));
// console.log('Toplam: ' + topla);

// var carp = data1 * data2;
// console.log('Çarpma: ' + carp);

// var cikarma = data1 - data2;
// console.log('Çıkarma: ' + cikarma);

// var bolum = data1 / data2;
// console.log('Bölüm: ' + bolum);

// var kalan = data1 % data2;
// console.log('Kalan: ' + kalan);

///////////////////////////////////////////////
//// ES6 (let,const, arrow function)
// var adi1="Hamit";
// var adi1="Hamit"; // Yazabilirsin
// let adi2="Mızrak";
// let adi2="Mızrak"; // Yazamazsın

///////////////////////////////////////////////
// // Sayısal
// let number = 1453;
// console.log('Sayısal: ' + number);
// console.log('Sayısal: ' + number);

// // Virgüllü Sayılar
// let float = 14.53;
// console.log('Virgüllü: ' + float);

// // Kelime
// let string = 'Malatya';
// console.log('Kelime: ' + string);
// console.log(`Kelime: ${string}`);

///////////////////////////////////////////////
// Logical Operator
// &&  VE
// ||  VEYA
//  !  DEĞİL

///////////////////////////////////////////////

// let data3 = 5;
// console.log(data3 + 1);
// console.log(data3++);
// console.log(++data3);

///////////////////////////////////////////////
// typeof: Türü nedir ?
// console.log(typeof 44);
// console.log(typeof 44.23);
// console.log(typeof 'Sivas');
///////////////////////////////////////////////
// FUNCTION
// 1-) Returnsuz , Parametresiz Function
function topla1() {
  console.log('Returnsuz , Parametresiz Function');
  let data1 = 20;
  let data2 = 5;
  console.log(data1 + data2);
}
// topla1();

// 2-) Returnsuz , Parametreli Function
function topla2(data1, data2) {
  console.log('Returnsuz , Parametreli Function');
  console.log(data1 + data2);
}
// topla2(20, 5);

// 3-) Returnlu , Parametresiz Function
function topla3() {
  console.log('Returnlu , Parametresiz Function');
  let data1 = 20;
  let data2 = 5;
  return data1 + data2;
}
// const data3 = topla3();
// console.log(data3);

// 4-) Returnlu , Parametreli Function
function topla4(data1, data2) {
  console.log('Returnlu , Parametreli Function');
  return data1 + data2;
}
// const data4 = topla4(20, 5);
// console.log(data4);

///////////////////////////////////////////////
///////////////////////////////////////////////
// Normal Function
function topla5() {
  console.log('Normal Function');
  let data1 = 20;
  let data2 = 5;
  console.log(data1 + data2);
}
// topla5();

// ANONYMOUS FUNCTION
const topla6 = function () {
  console.log('Anonymous Function');
  let data1 = 20;
  let data2 = 5;
  console.log(data1 + data2);
};
// topla6();

// ARROW FUNCTION
const topla7 = () => {
  console.log('Arrow Function');
  let data1 = 20;
  let data2 = 5;
  console.log(data1 + data2);
};
// topla7();

///////////////////////////////////////////////
// ES5(2016)
// var number1 = 5;
// let number2 = 15;
// number2 = 45;
// const number3 = 25;
// number3 = 65;

///////////////////////////////////////////////
// CONDITION (Karar)
const conditionData1 = () => {
  const number = 5;
  if (number > 0) {
    console.log(number + ' sayısı Pozitif');
  } else {
    console.log(`${number} sayısı Negatif`);
  }
};
// conditionData1();

// Ternary
const conditionData2 = () => {
  const number = 5;
  const result = number > 0 ? ' sayısı Pozitif' : 'sayısı Negatif';
  console.log(result);
};
// conditionData2();

const conditionData3 = () => {
  const number = 5;
  if (number == 0) {
    console.log(number + ' sayısı ');
  } else if (number == 1) {
    console.log(number + ' sayısı ');
  } else if (number == 2) {
    console.log(number + ' sayısı ');
  } else if (number == 3) {
    console.log(number + ' sayısı ');
  } else if (number == 4) {
    console.log(number + ' sayısı ');
  } else if (number == 5) {
    console.log(number + ' sayısı ');
  } else {
    console.log(`${number} sayısı 0<=SAYI<=5 dışındadır`);
  }
};
// conditionData3();

// Switch-Case
const conditionData4 = () => {
  const number = 5;
  switch (number) {
    case 0:
      console.log(number + ' sayısı ');
      break;

    case 2:
      console.log(number + ' sayısı ');
      break;

    case 1:
      console.log(number + ' sayısı ');
      break;

    case 3:
      console.log(number + ' sayısı ');
      break;

    case 4:
      console.log(number + ' sayısı ');
      break;

    case 5:
      console.log(number + ' sayısı ');
      break;

    default:
      console.log(`${number} sayısı 0<=SAYI<=5 dışındadır Switch-Case`);
      break;
  }
};
// conditionData4();

///////////////////////////////////////////////
// 1 artır
// i++
// i=i+1
// i+=1

///////////////////////////////////////////////
// LOOP (Döngüler)

// NORMAL
const normData = () => {
  console.log('Normal Toplam: ' + (1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9));
};
// normData();

// For
const loopForData = () => {
  let number = 0;
  for (let i = 1; i <= 9; i++) {
    //console.log(i + ' ');
    number = number + i;
  }
  console.log(`For Toplam: ${number}`);
};

// loopForData();

// While
const loopWhileData = () => {
  let number = 0;

  let i = 1;
  while (i <= 9) {
    //console.log(i + ' ');
    number = number + i;
    i++;
  }
  console.log(`While Toplam: ${number}`);
};

// loopWhileData();

///////////////////////////////////////////////
// Recursive (Tekrarlayan)
const factoriyel = (number) => {
  if (number <= 1) return 1;
  return number * factoriyel(number - 1);
};
// const result2 = factoriyel(6);
// console.log(result2);

///////////////////////////////////////////////
// string
let cityData = () => {
  // Kelime
  let vocabulary = ' javascript ÖĞReniyORUm javascript ';
  console.log(vocabulary);
  console.log(vocabulary.length);
  console.log(vocabulary.length - 1);
  console.log(vocabulary.toLowerCase());
  console.log(vocabulary.toUpperCase());
  console.log(vocabulary.trim().toUpperCase());
  console.log(vocabulary.concat('java'));
  console.log(vocabulary.indexOf('javascript'));
  console.log(vocabulary.lastIndexOf('javascript'));

  //javascript ÖĞReniyORUm javascript
  let newVocabulary = vocabulary.trim();
  console.log(newVocabulary.indexOf('javascript'));
  console.log(newVocabulary.lastIndexOf('javascript'));
  console.log(newVocabulary.charAt(0)); // ilk karakter
  console.log(newVocabulary.charAt(newVocabulary.length - 1)); // son karakter
  console.log(newVocabulary.startsWith('javascript')); //ile mi başlıyor
  console.log(newVocabulary.endsWith('javascript')); //ile mi bitiyor
  console.log(newVocabulary.substring(2)); // istedeiğim yeri ver
  console.log(newVocabulary.substring(2, 5)); // istedeiğim yeri ver ==>  2<=DATA<=5-1
};
//cityData();
///////////////////////////////////////////////
// Diziler

let hal = () => {
  const meyveler = ['Elma', 'Armut', 'Üzüm', 'İncir', 'Portakal'];
  console.log(meyveler);
  console.log(meyveler[0]);
  console.log(meyveler[4]);
  console.log(meyveler[5]); //undefined

  // Ekle
  meyveler[5] = 'Kavun';
  console.log(meyveler[5]); //

  // push
  meyveler.push('Karpuz');
  console.log(meyveler[6]);
  console.log('Eleman sayısı: ' + meyveler.length);
  console.log(meyveler[7 - 1]);

  meyveler.push('Çilek');
  console.log(meyveler[8 - 1]);
  console.log(meyveler[meyveler.length - 1]);
  console.log(meyveler[0].substring(1, 4)); // 1<=DATA<=4-1
  console.log(meyveler[0].toString().substring(1, 4)); // 1<=DATA<=4-1
};
//hal();

let technology = () => {
  const backend = 'java,nodejs,spring,python,C#';
  console.log(backend);
  // let data = backend.split(' '); //hata
  let data = backend.split(',');
  console.log(data[0]);
  console.log(data[1]);

  console.log('==================================');

  const frontend = ['Html5', 'Css3', 'Bootstrap5', 'Nodejs', 'React'];
  for (let i = 0; i < frontend.length; i++) {
    console.log(frontend[i]);
  }
};
//technology();

///////////////////////////////////////////////
const mathFunction = () => {
  console.log(Math.abs(-100));
  console.log(Math.pow(2, 5));
  console.log(Math.sqrt(36.25));
  console.log(Math.min(325, -600));
  console.log(Math.max(325, -600));
  console.log(Math.PI);
  console.log(Math.E);
  console.log(Math.floor(2.9));
  console.log(Math.ceil(2.001));
  console.log(Math.round(8.4));
  console.log(Math.round(8.5));
  console.log(Math.round(8.6));
};
// mathFunction();

///////////////////////////////////////////////
// Object
let objectdata = () => {
  let person = {
    name: 'Hamit',
    surname: 'Mızrak',
    number: 4444,
    tecno: ['Html5', 'Css3', 'Js', 'Bootstrap5'],
    student: {
      school_number: 14.53,
      min: Math.min(1, 2, 500, -1000),
      max: Math.max(1, 2, 500, -1000),
      abs: Math.abs(-100),
      sqrt: Math.sqrt(25),
      pow: Math.pow(2, 5),
    },
  }; // end person
  console.log(person);
  // console.log(person.name.toUpperCase());

  let array = [person.name, person.surname];
  // console.log(array[0]);
  // console.log(array[1]);

  let temp = person.tecno[0];
  console.log('First Array (Index),  In Object: ' + temp);

  let data = person.student.school_number;
  console.log(data);
  
}; // end objectdata

objectdata();

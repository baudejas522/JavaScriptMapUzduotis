// const games = [
//   { title: "Cyberpunk 2077", genre: "RPG", price: 59.99 },
//   { title: "Baldur's Gate 3", genre: "RPG", price: 69.99 },
//   { title: "The Witcher 3", genre: "RPG", price: 39.99 },
//   { title: "Hades", genre: "Roguelike", price: 24.99 },
//   { title: "Forza Horizon 5", genre: "Racing", price: 59.99 },
//   { title: "Stardew Valley", genre: "Simulation", price: 14.99 },
//   { title: "Hollow Knight", genre: "Action", price: 14.99 }
// ];


// const getGamesByGenreWithDiscount = (games, genre, discountPercent) =>
// {
//     const names = games.map((game) =>
//         {
//             const discound = game.price * (discountPercent / 100) //discountas
//             const newPrice = game.price - discound // Kaina su nuolaida

//             return {title: game.title, genre : game.genre,  price: Number(newPrice.toFixed(2))} //Number kad be " ". to fixed 2 po kablelio
//         });
    
//     const nameGenre = names.filter((game) => 
//         {
//             return game.genre.toLowerCase()  === genre.toLowerCase() // to lower case kad nesvarbu mazosios ar didziosios
//         })

//     const full = nameGenre.map((fullGame) =>
//         {
//             return `${fullGame.title} - ${fullGame.genre} - ${fullGame.price}` // naujas zaidimu masyvas
//         })
//         return full
// }

// console.log(getGamesByGenreWithDiscount(games, "rpg", 20)) 

// --------------=1---------------

// const books = [
//   { title: "The Hobbit", author: "J. R. R. Tolkien", year: 1937, copies: 3, borrowed: 2 },
//   { title: "Dune", author: "Frank Herbert", year: 1965, copies: 5, borrowed: 5 },
//   { title: "The Martian", author: "Andy Weir", year: 2011, copies: 4, borrowed: 1 },
//   { title: "1984", author: "George Orwell", year: 1949, copies: 2, borrowed: 0 }
// ];

// const book = books.map((book) =>
//     {
//         return {title: book.title, author: book.author, year: book.year, copies: book.copies, borrowed: book.borrowed} //isveda visas knygaas 1
//     })

//     const canBorrow = book.filter((information) =>
//         {
//             // kiek galima dar pasiskolinti 2
//             let borrowCounter = (information.copies - information.borrowed); // apskaiciuoja kiek liko kopiju
//             let canBorrow = borrowCounter > 0 ;//  knygos kurias galima pasiskolinti 3

//             return canBorrow;
//         })


// let oldest = books[0] ;
// let count = 0;

// for(const book of books) // Cia naudojau orginalu masyva 
//     {
//         count += book.borrowed; // sudeda visas knygas pasiskolintas
        
//         if(book.year < oldest.year) // suranda seniausia knyga
//             {
//                 oldest = book;
//             }
//     }

// console.log(book) // 1
// console.log(canBorrow) // 2-3
// console.log(oldest.title, oldest.year) //seniausia 4
// console.log("Isviso knygu pasiskolinta:", count) // 5

// --------------2---------------

// const students = [
//   { name: "Aisha", group: "A", grades: [8, 9, 7, 10] },
//   { name: "Ben", group: "A", grades: [5, 6, 7, 6] },
//   { name: "Chloe", group: "B", grades: [9, 10, 10, 8] },
//   { name: "Daniel", group: "B", grades: [4, 5, 6, 5] },
//   { name: "Eva", group: "A", grades: [7, 8, 8, 9] }
// ];


// const student = students.map((stud) =>
//     {
//         let sum = 0; 
        
//         for(let students of stud.grades)
//             {
//                 sum += students / 4 // jeigu nezinotime galima ir stud.grades.length (ilgi parodo) //Kiek vieno vidurkis apskaiciuotas 1
//             }
            
//         let pass = sum >= 6 ? "Pass" : "Fail" // apskaiciuoja pass ar fail 2 (gan patogu "?" maziem isvedinam)
//         return {name : stud.name, group: stud.group,  grades: stud.grades, vidurkis: Math.round(sum), result: pass} //isveda viska + Pass ar Fail 3
//         // naudojau Round kad apvalintu normaliai O ne i zeme (floor) ar i virsu (ceil)

//     })

// const minimalNumber = student.filter((avg) =>
//     {
//         return  avg.vidurkis >= 8; //isveda tik tuos kuriu vidurkis 8 arba daugiau 
//     })

// const groupA = students.filter((studGroup) =>
//     {
//         return studGroup.group === "A";//atrenka grupe A  // 6
//     })

// const groupB = students.filter((studGroup) =>
// {  
//         return studGroup.group === "B"; //atrenka grupe B //6
// })

// let best = student[0]; // Ne orginalus masyvas naudotas bet mano perdarytas su Map

//     for(let stud of student)
//         {
//             if(stud.vidurkis > best.vidurkis)
//                 {
//                     best = stud;    // Cia suranta geriausia vidurki 5
//                 }
//         }


// //Manau kad cia galejau parasyti tikrai kitaip bet neisgalvojau kaip sujugnti tai padariau su tuo paciu kodu skirtingas grupes
// let sum = 0;
// let count = 0;
    
//     for(const stud of groupA) // Cia naudojau atrinkta grupe A
//         {
//             for(const grade of stud.grades)
//                 {
//                     sum += grade; // sudedu visus pazymius 
//                     count++; // skaiciuoju kiek turiu visu pazymiu 
//                 }
//             }

// let sumTwo = 0;
// let countTwo = 0;
    
//     for(const stud of groupB) // Cia naudojau atrinkta grupe B
//         {
//             for(const grade of stud.grades)
//                 {
//                     sumTwo += grade; // sudedu visus pazymius
//                     countTwo++; // skaiciuoju kiek turiu visu pazymiu (kaip ir su A)
//                 }
//             }

    
//     console.log(student); // 1 vidurkis, 2 isvedimas, 3 pass/fail
//     console.log(minimalNumber); // 4
//     console.log(best); // 5
//     console.log("Klase A:", Math.round(sum / count)); // 6 
//     console.log("Klase B:", Math.round(sumTwo / countTwo)); // 6


// --------------3---------------

const orders = [
  {
    orderId: 101,
    customer: "Mia",
    discountPercent: 10,
    items: [
      { name: "Keyboard", price: 45, quantity: 1 },
      { name: "Mouse", price: 20, quantity: 2 }
    ]
  },
  {
    orderId: 102,
    customer: "Noah",
    discountPercent: 0,
    items: [
      { name: "Monitor", price: 180, quantity: 1 },
      { name: "HDMI cable", price: 12, quantity: 3 }
    ]
  },
  {
    orderId: 103,
    customer: "Olivia",
    discountPercent: 15,
    items: [
      { name: "Headphones", price: 70, quantity: 1 },
      { name: "Microphone", price: 55, quantity: 1 },
      { name: "Mouse", price: 20, quantity: 1 }
    ]
  }
];
    
const order = orders.map((order) =>
    {
       let startingPrice = 0;
       let quant = 0;

       for(let item of order.items) 
        {
            // apskaiciuoja pradine suma 1

            let allPriceCalc = item.price * item.quantity //apskaiciuoja kiek prekiu yra uzsakyta (padauginam is quantity kad gautume visu tuos paties prekiu skaiciu)
            startingPrice += allPriceCalc //parodo visu prekiu pradine kaina be nuolaidos 1

            quant += item.quantity //parodo kiek vienetu isviso yra uzsakyta 5 prideda i viena visas quantyti
          }

          // apskaiciuoja nuolaida 2
          let discountCalc = (order.discountPercent / 100) * startingPrice
          let fullDisc = (startingPrice - discountCalc) // Gaunama nuolaida
          
          return { // nerasiau i viena eile nes jau per daug gavosi
            id: order.orderId,  
            customer: order.customer, 
            items: order.items, 
            quantity: quant, // 5 parodo kiek vienetu isviso yra uzsakyta
            fullprice: startingPrice,
            discount: order.discountPercent,
            priceDiscount: fullDisc}  
        });
        // also isveda tik pirmus 5 kaip suprantu ? paskui tik paspaudus parodo viska.

        
        // 3 suranda didziausia po nuolaidos
        let mostExpensive = order[0]
        
        for(let price of order)
          {
            if(price.priceDiscount > mostExpensive.priceDiscount)
              {
                mostExpensive = price
              }
            }
            
            
            let aboveHundred = order.filter((hundred) =>
              {
                if(hundred.priceDiscount >= 100 )
                  {
                    return order
                  }
                })

 /* 
 1 pradine suma, 
 2 nurodo nuolaida ir apskaiciuoja, 
 3 isveda  numerį, klientą, prekes, kiekius, pradinę sumą, nuolaidą ir galutinę sumą 
 
 */
 console.log(order)         
 console.log(mostExpensive) // 4 brandgiausias 
console.log(aboveHundred)
                




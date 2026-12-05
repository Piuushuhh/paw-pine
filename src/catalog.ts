export const pets = [
  {id:'milo',name:'Milo',breed:'Golden Retriever',kind:'Dogs',age:'12 weeks',ageMonths:3,gender:'Male',price:850,image:'photo-1552053831-71594a27632d',tag:'New arrival',color:'Honey'},
  {id:'olive',name:'Olive',breed:'British Shorthair',kind:'Cats',age:'4 months',ageMonths:4,gender:'Female',price:720,image:'photo-1514888286974-6c03e2ca1dba',tag:'Meet me',color:'Lilac'},
  {id:'pippin',name:'Pippin',breed:'Holland Lop',kind:'Rabbits',age:'10 weeks',ageMonths:2.5,gender:'Male',price:180,image:'photo-1585110396000-c9ffd4e4b308',tag:'Gentle soul',color:'Chestnut'},
  {id:'sunny',name:'Sunny & Sage',breed:'Budgerigars',kind:'Birds',age:'8 weeks',ageMonths:2,gender:'Pair',price:95,image:'photo-1552728089-57bdde30beb3',tag:'A little pair',color:'Blue & green'},
  {id:'biscuit',name:'Biscuit',breed:'Cavalier King Charles',kind:'Dogs',age:'14 weeks',ageMonths:3.5,gender:'Female',price:920,image:'photo-1548199973-03cce0bbc87b',tag:'New arrival',color:'Tricolor'},
  {id:'mochi',name:'Mochi',breed:'Ragdoll',kind:'Cats',age:'5 months',ageMonths:5,gender:'Male',price:780,image:'photo-1573865526739-10659fec78a5',tag:'Meet me',color:'Seal point'},
  {id:'miso',name:'Miso',breed:'Syrian Hamster',kind:'Small animals',age:'9 weeks',ageMonths:2.25,gender:'Female',price:65,image:'photo-1425082661705-1834bfd09dca',tag:'Curious little soul',color:'Golden'},
  {id:'blue',name:'Blue',breed:'Betta Fish',kind:'Fish',age:'Adult',ageMonths:12,gender:'Male',price:28,image:'photo-1524704654690-b56c05c78a00',tag:'A little wonder',color:'Blue'},
];
export const products = [
  {id:'bowl',name:'Sunday Ceramic Bowl',category:'Accessories',price:34,image:'photo-1589924691995-400dc9ecc119',desc:'A weighty, hand-finished stoneware bowl.'},
  {id:'lead',name:'The Everyday Lead',category:'Collars & leads',price:42,image:'photo-1551717743-49959800b1f6',desc:'Soft woven cotton, made for everyday adventures.'},
  {id:'bed',name:'Cloud Nine Dog Bed',category:'Beds',price:118,image:'photo-1541599540903-216a46ca1dc0',desc:'A washable, cloud-soft place to land.'},
  {id:'toy',name:'Good Day Play Set',category:'Toys',price:28,image:'photo-1535294435445-d7249524ef2e',desc:'A considered collection for curious noses.'},
  {id:'brush',name:'Sunday Grooming Brush',category:'Grooming',price:24,image:'photo-1516734212186-a967f81ad0d7',desc:'Gentle daily grooming for a glossy coat.'},
  {id:'food',name:'Field Notes Puppy Food',category:'Food',price:56,image:'photo-1582798358481-d199fb7347bb',desc:'Thoughtfully sourced nutrition for growing pups.'},
];
export const img=(id:string,w=900)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;

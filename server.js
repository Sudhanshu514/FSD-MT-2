
const e=require('express'),m=require('mongoose'),app=e();
app.use(e.json());

m.connect('mongodb://127.0.0.1:27017/libraryDB');

const B=m.model('Book',new m.Schema({
 title:String,author:String,genre:String,publishedYear:Number
}));

app.post('/books',async(q,s)=>s.json(await B.create(q.body)));
app.get('/books',async(q,s)=>s.json(await B.find()));
app.put('/books/:id',async(q,s)=>s.json(await B.findByIdAndUpdate(q.params.id,q.body,{new:true})));
app.delete('/books/:id',async(q,s)=>s.json(await B.findByIdAndDelete(q.params.id)));

m.connection.once('open',()=>app.listen(3000,()=>console.log('Server Running')));

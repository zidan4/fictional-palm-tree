import express from 'express';
//import { query, body, matchedData, checkSchema, validationResult } from 'express-validator';
//import { userValidationSchema } from './validationSchema.mjs';
import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';

const app = express( );
app.use(express.json( ));
app.use(express.urlencoded( { extended: true } ) );


const users = [
  { id: 1, name: 'Alice', displayName: 'Ally' },
  { id: 2, name: 'Bob', displayName: 'Bobby' },
  { id: 3, name: 'Charlie', displayName: 'Charlie' },
  { id: 4, name: 'Diana', displayName: 'Diana' },
  { id: 5, name: 'Ethan', displayName: 'Ethan' },
  { id: 6, name: 'Fiona', displayName: 'Fiona' },
  { id: 7, name: 'George', displayName: 'George' },
  { id: 8, name: 'Hannah', displayName: 'Hannah' },
  { id: 9, name: 'Ian', displayName: 'Ian' },
  { id: 10, name: 'Jane', displayName: 'Jane' },
]

const products = [
  { id: 1, name: 'Laptop', price: 999.99 },
  { id: 2, name: 'Smartphone', price: 699.99 },
  { id: 3, name: 'Tablet', price: 399.99 },
  { id: 4, name: 'Headphones', price: 199.99 },
  { id: 5, name: 'Smartwatch', price: 249.99 },
  { id: 6, name: 'Camera', price: 549.99 },
  { id: 7, name: 'Printer', price: 149.99 },
  { id: 8, name: 'Monitor', price: 299.99 },
  { id: 9, name: 'Keyboard', price: 89.99 },
  { id: 10, name: 'Mouse', price: 49.99 },
];

const PORT = process.env.PORT || 3000;

const loggingMid = ( ) => ( req, res, next ) => {
  console.log( `${ req.method } ${ req.path } - ${ new Date().toISOString() }` );
  const {
    params: { id },
  } = req;

  const parsedId = parseInt(id);

  if (isNaN(parsedId)) {
    return res.status(400).send({ msg: "Invalid user ID" });
  }

  const userIndex = users.findIndex((u) => u.id === parsedId);
  if (userIndex === -1) {
    return res.status(404).send({ msg: "User not found" });
  }
  req.userIndex = userIndex;
  next();
}



app.get( '/', loggingMid, (req, res) => {
  res.status(201).send({msg: 'hello friend'});
});

import usersRouter from "./router.mjs"
app.use(usersRouter)


app.get( "/users/:id", (req, res) => {
  const { id } = req.params;
  const user = users.find( u => u.id === parseInt(id) );
  if ( user ) {
    res.status(200).send( user );
  } else {
    res.status(404).send({ msg: 'User not found' });
  }
});

app.post( '/users', (req, res) => {
  console.log( req.query );
 // res.status(201).send({msg: 'User created'});
  const newUser = { id: (users.length ) + 1, name: "pablo", displayName: "pablovic" }
  users.push(newUser);
  res.send( users )
});



app.put( '/users/:id', loggingMid, (req, res) => {
  const { body, userIndex } = req;
  const parsedId = parseInt(req.params.id);
  users[userIndex] = { id: parsedId, ...body };
  return res.status(200).json(users[userIndex]);
});

app.patch( '/users/:id', loggingMid, (req, res) => {
  const { body, userIndex } = req;
  users[userIndex] = { ...users[userIndex], ...body };
  return res.status(200).json(users[userIndex]);
});


app.delete('/users/:id', loggingMid, (req, res) => {
   const { userIndex } = req;
  users.splice(userIndex, 1);
  return res.status(200).send({ msg: 'User deleted successfully' });
});


app.get('/products', (req, res) => {
  res.status(200).json(products);
});

app.get( '/products/:id', (req, res) => {
  const {body, params: {id}} = req;
  const parsedId = parseInt(id)
  if(isNaN(parsedId)) return res.status(400).send({msg: 'Invalid Product'})
  const product = products.find( p => p.id === parsedId );
  if ( product ) {
    res.status(200).send( product );
  } else {
    res.status(404).send({ msg: 'Product not found' });
  }
});

app.put( '/products/:id', (req, res) => {
  const { body, params: { id } } = req;

  const parsedId = parseInt(id);
  if ( isNaN(parsedId) ) {
    return res.status(400).send({ msg: 'Invalid product ID' });
  }

  const productIndex = products.findIndex( p => p.id === parsedId );
  if ( productIndex === -1 ) {
    return res.status(404).send({ msg: 'Product not found' });
  }

  products[productIndex] = { id: parsedId, ...body };
  return res.status(200).json(products[productIndex]);
});

app.patch( '/products/:id', (req, res) => {
  const { body, params: { id } } = req;

  const parsedId = parseInt(id);
  if ( isNaN(parsedId) ) {
    return res.status(400).send({ msg: 'Invalid product ID' });
  }

  const productIndex = products.findIndex( p => p.id === parsedId );
  if ( productIndex === -1 ) {
    return res.status(404).send({ msg: 'Product not found' });
  }

  products[productIndex] = { ...products[productIndex], ...body };
  return res.status(200).json(products[productIndex]);
});

app.delete('/products/:id', (req, res) => {
  const { params: {id} } = req;
  const parsedId = parseInt(id);
  if (isNaN(parsedId)) return res.status(400).send({msg: 'Invalid Product ID'})

  const productIndex = products.findIndex( p => p.id === parsedId );
  if ( productIndex === -1 ) {
    return res.status(404).send({ msg: 'Product not found' });
  }

  products.splice(productIndex, 1);
  return res.status(200).send({ msg: 'Product deleted successfully' });
});

app.use(loggingMid( ));
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Access it at http://localhost:${PORT} benito flex`);
});

const name = "pablo";
console.log(`Server started by ${name.toUpperCase( )}`);
import express from 'express';

const app = express( );
app.use(express.json( ));

const users = [
  { id: 1, name: "John Doe", displayName: "johnny" },
  { id: 2, name: "Jane Smith", displayName: "jane" },
  { id: 3, name: "Alice Johnson", displayName: "alice" },
  { id: 4, name: "Bob Brown", displayName: "bob" },
  { id: 5, name: "Charlie Davis", displayName: "charlie" },
  { id: 6, name: "Diana Evans", displayName: "diana" },
  { id: 7, name: "Frank Green", displayName: "frank" },
  { id: 8, name: "Grace Harris", displayName: "grace" },
  { id: 9, name: "Hank Irving", displayName: "hank" },
  { id: 10, name: "Ivy Jackson", displayName: "ivy" },
  { id: 11, name: "ryu hakari", displayName: "ryu" },
];

const products = [
  { id: 1, name: "Laptop", price: 999.99 },
  { id: 2, name: "Smartphone", price: 699.99 },
  { id: 3, name: "Tablet", price: 399.99 },
  { id: 4, name: "Headphones", price: 199.99 },
  { id: 5, name: "Smartwatch", price: 299.99 },
  { id: 6, name: "Camera", price: 499.99 },
  { id: 7, name: "Printer", price: 149.99 },
  { id: 8, name: "Monitor", price: 249.99 },
  { id: 9, name: "Keyboard", price: 89.99 },
  { id: 10, name: "Mouse", price: 49.99 },
];

const PORT = 3500;

const logingMiddleware = ( req, res, next ) => {
  console.log( `${ req.method } ${ req.path } - ${ new Date().toISOString() }` );
  next( );
}

app.listen( PORT, () => {
  console.log( `Server running on http://localhost:${ PORT } TimeRunsOut` );
} );

app.get( "/", logingMiddleware, ( req, res ) => {
  res.json( { message: "Hello from Express!" } );
} );

import { query, validationResult } from 'express-validator';

app.get( "/api/users", logingMiddleware, query("filter").isString().notEmpty(), ( req, res ) => {
  const { query: {filter, value} } = req;
  const result = validationResult( req);
  console.log( result )
  //if (!filter && !value) return res.json(users);
  if ( filter && value ) return res.json( users.filter( u => u[ filter ].includes( value ) ) );
  res.json( users );
  console.log( `Returned ${ users.length } users` );
} );

app.get( "/api/users/:id", ( req, res ) => {
  const { params: {id}} = req;
  const user = users.find( u => u.id === parseInt( id ) );
  if ( user ) {
    res.status(203).json( user );
  } else {
    res.status( 404 ).json( { message: "User not found" } );

}} );


app.put( "/api/users/:id", ( req, res ) => {
  const { params: {id}, body } = req;
  const userIndex = users.findIndex( u => u.id === parseInt( id ) );
  if ( userIndex !== -1 ) {
    users[userIndex] = { ...users[userIndex], ...body };
    res.json( users[userIndex] );
  } else {
    res.status( 404 ).json( { message: "User not found" } );
  }
} );

app.patch( "/api/users/:id", ( req, res ) => {
  const { params: {id}, body } = req;
  const user = users.find( u => u.id === parseInt( id ) );
  if ( user ) {
    Object.assign( user, body );
    res.json( user );
  } else {
    res.status( 404 ).json( { message: "User not found" } );
  }
} );

app.put( "/api/products/:id", ( req, res ) => {
  const { params: {id}, body } = req;
  const productIndex = products.findIndex( p => p.id === parseInt( id ) );
  if ( productIndex !== -1 ) {
    products[productIndex] = { ...products[productIndex], ...body };
    res.json( products[productIndex] );
  } else {
    res.status( 404 ).json( { message: "Product not found" } );
  }
} );

app.patch( "/api/products/:id", ( req, res ) => {
  const { params: {id}, body } = req;
  const product = products.find( p => p.id === parseInt( id ) );
  if ( product ) {
    Object.assign( product, body );
    res.json( product );
  } else {
    res.status( 404 ).json( { message: "Product not found" } );
  }
} );

import cookieParser from "cookie-parser";
app.get( "/api/products", ( req, res ) => { 
  res.cookie( "hallo", "friend", {maxAge: 6000});
  console.log(res.header.cookie)
  res.json(products);
  console.log( `Returned ${ products.length } products` );
})
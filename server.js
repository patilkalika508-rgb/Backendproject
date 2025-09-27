//import express from "express";

const express = require("express");
let server = express();
//create an api which returns hello world

server.get("/", (req, res) => {
    res.json("Hello World!");
})

server.get("/health", (req, res) => {
    res.json( "OK, server is up and running.." );
})
server.get("/skincare", (req, res) => {
    res.sendFile(__dirname + "/webpage.html");
})
server.get("/products", (req, res) => {
    res.sendFile(__dirname + "/products.html");
})
server.get("/cart", (req, res) => {
    res.sendFile(__dirname + "/cart.html");
})
server.get("/goBack", (req, res) => {
    res.sendFile(__dirname + "/webpage.html");
})

server.listen(8000, () => {
    console.log("Server is running on port 8000");
})





const musicModel = require("../models/music.model");
const albumModel = require("../models/album.model");
const { uploadFile } = require("../services/storage.services");
const jwt = require("jsonwebtoken");


//u have to makeit protected.check the role of the user from the token and then allow only artist to create music
async function createMusic( req,res){

    const {title} = req.body;
    const file = req.file;


const result = await uploadFile(file.buffer.toString("base64"));

const music = await musicModel.create({
    uri: result.url,
    title,
    artist: req.user.id,
})

res.status(201).json({
    message: "music created successfully",
    music: {
        id: music._id,
        uri: music.uri,
        title: music.title,
        artist: music.artist
    }
})
    

}

async function createAlbum(req,res){

        const {title,musics} = req.body;
        const album = await albumModel.create({
            title,
            musics: musics,
            artist: req.user.id,
        })
        res.status(201).json({
            message: "album created successfully",
            album: {
                id: album._id,
                title: album.title,
                music: album.musics,
                artist: album.artist,
            }
        })
        
    
}

async function getAllMusic(req,res){
    const musics = await musicModel
    .find()
    //.skip(2) skips the first 2 documents and then returns the next 10 documents
    .limit(10)
    .populate("artist","username email")
    res.status(200).json({
        message: "all musics",
        musics:musics,
    })
}

async function getAllAlbums(req,res){
    const albums = await albumModel.find().select("title artist ").populate("artist","username email").populate("musics")
    res.status(200).json({
        message: "all albums",
        albums: albums  ,
    })
}

async function getAlbumById(req,res) {
    const albumId = req.params.albumId;
    const album = await albumModel.findById(albumId).populate("artist","username email").populate("musics")

    return res.status(200).json({
        message: "album details",
        album: album,
    })
}
module.exports = {createMusic, createAlbum, getAllMusic, getAllAlbums, getAlbumById}
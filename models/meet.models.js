const mongoose = require("mongoose");

const speakerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
    },
    profile: {
      type: String,
    },
    pic: {
      type: String,
    }
  },
  { _id: false }
);

const eventSchema = new mongoose.Schema({
    title : {
        type:String,
    },
    hostedBy: {
        type : String,
    },
    eventType: {
        type:String,
       
    },
    description  : {
        type : String,
    },
    
    venue: {
        type : String,
    },
    price: {
        type : Number,
    },
    eventDay:{
        type : String,
    },
    eventDate:{
        type : Date,
    },
    eventStartTime:{
        type : String,
    },
    eventEndTime:{
        type : String,
    },
    imgUrl:{
        type : String,
    },
    dressCode : {
        type : String,
    },
     ageRestriction : {
        type : String,
    },
    speakers: {
      type: [speakerSchema],
    },
    eventTag: [
        {
        type:String,
    }
]
    
},
{
    timestamp:true
});

const Event = mongoose.model("Event", eventSchema);
module.exports = Event
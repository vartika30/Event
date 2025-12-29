const express = require("express")
const app = express()

const {initializeDatabase} = require("./db/db.connect");
const fs = require("fs");
const Event = require("./models/meet.models");

app.use(express.json());

const cors = require("cors");
const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

app.use(cors(corsOptions));

initializeDatabase();


async function createEvent(newEvent){
     
    try{

        const event = new Event(newEvent)
        const savedEvent = await event.save()
        console.log("New Event data:", savedEvent)
        return savedEvent
    }catch(error){
        throw error

    }
  }

   app.post("/events", async(req,res) => {
      try{
        const savedEvent = await createEvent(req.body);
        res.status(200).json({message:"Event added", events:savedEvent})
      }catch(error){
        res.status(500).json({error:"Failed to add Event"})
      }
  })

  async function readAllEvents(){
    try{

        const allEvents = await Event.find()
        console.log(allEvents)
        return allEvents

    }catch(error){
        throw error
    }
}

app.get("/events", async(req,res) => {
    const event = await readAllEvents();
    res.send(event);
})

  async function filterByType(eventtype){
     try{

        const event = await Event.find({eventType:eventtype})
        return event
    }catch(error){
        throw error
    }
  }

  app.get("/event/:eventType", async(req,res) => {
      try{
        const filterEvent = await filterByType(req.params.eventType);
       if(filterEvent){
        res.json(filterEvent)
       }else{
        res.status(404).json({error:"Event not found."})
       }
      }catch(error){
        res.status(500).json({error:"Failed to fetch Event"})
      }
  })

    async function filterByTitleTag(eventTitleTag){
     try{
        const eventTitle = await Event.findOne({title:eventTitleTag})
        if(eventTitle){
            return eventTitle
        }else{
            const eventTag = await Event.findOne({eventTag:eventTitleTag})
            return eventTag
        }
        
    }catch(error){
        throw error
    }
  }

  app.get("/event/search/:data", async(req,res) => {
      try{
        const filterTitle = await filterByTitleTag(req.params.data);
       if(filterTitle){
        res.json(filterTitle)
       }else{
        res.status(404).json({error:"Event not found."})
       }
      }catch(error){
        res.status(500).json({error:"Failed to fetch Event"})
      }
  })

  async function getEventById(eventId){
     try{
        const event = await Event.findById(eventId)
        return event
    }catch(error){
        throw error
    }
  }

  app.get("/events/:eventId", async(req,res) => {
      try{
        const filterData = await getEventById(req.params.eventId);
       if(filterData){
        res.json(filterData)
       }else{
        res.status(404).json({error:"Event not found."})
       }
      }catch(error){
        res.status(500).json({error:"Failed to fetch Event"})
      }
  })

  const PORT = 3000
app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
})
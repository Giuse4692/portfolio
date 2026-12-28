// Edit this file only to add content. Each id must be unique.
window.PORTFOLIO = {
 name: "Artist Name",
 role: "Digital Artist",
 intro: "3D modelling, game environments, concept art and visual storytelling.",
 mark:"N", email:"", artstation:"", linkedin:"", cv:"", photo:"",
 about: "A multidisciplinary digital artist portfolio, with a focus on 3D modelling, game environments, concept art and visual storytelling. This preview will be personalized with the artist’s actual biography and projects.",
 // Add the exact course, dates and experience when available.
 education:[{title:"NABA",detail:"",period:""}],
 experience:[],
 skills:["Maya","Unreal Engine","Premiere Pro"],
 demo:true,
 categories:[
 {id:"3d",label:"3D Art",icon:"cube",image:"assets/robot.webp",description:"Hard-surface models, characters and props."},
 {id:"game",label:"Game Art",icon:"game",image:"assets/world.webp",description:"Environments, world building and real-time art."},
 {id:"concept",label:"Concept Art",icon:"pen",image:"assets/sketch.webp",description:"Sketches, visual development and illustration."},
 {id:"video",label:"Video",icon:"play",image:"assets/ship.webp",description:"Editing, visual storytelling and motion."}
 ],
 projects:[
 {id:"outpost",title:"Lunar Outpost",category:"game",featured:true,image:"assets/hero.webp",tools:"Environment Art",description:"An industrial outpost set against the violet horizon of a distant moon.",gallery:[{src:"assets/facility.webp",caption:"Interior atmosphere study"},{src:"assets/hangar.webp",caption:"Hangar mood study"}],demo:true},
 {id:"helmet",title:"Sentinel",category:"3d",featured:true,image:"assets/robot.webp",tools:"Hard-surface design",description:"A weathered explorer helmet with layered armor and illuminated visor.",demo:true},
 {id:"canyon",title:"Beyond the Rift",category:"game",featured:true,image:"assets/world.webp",tools:"Environment design",description:"An industrial settlement overlooking a vast alien canyon.",demo:true},
 {id:"concept",title:"Explorer Studies",category:"concept",featured:true,image:"assets/sketch.webp",tools:"Character exploration",description:"Portrait studies and character design for a fictional explorer.",demo:true},
 {id:"showreel",title:"Flight Sequence",category:"video",featured:true,image:"assets/ship.webp",tools:"Demo video",description:"A silent motion preview of an original spacecraft illustration.",video:"assets/demo.mp4",demo:true},
 {id:"outpost-film",title:"Outpost Cinematic",category:"video",image:"assets/hero.webp",tools:"Demo video",description:"A silent camera-motion study made from the lunar outpost illustration.",video:"assets/outpost-preview.mp4",demo:true},
 {id:"crate",title:"Cargo Module",category:"3d",image:"assets/crate.webp",tools:"Interactive 3D demo",description:"An industrial cargo module design. The included simplified GLB illustrates how interactive assets will be presented.",model:"assets/demo.glb",demo:true},
 {id:"drone",title:"Scout Drone",category:"3d",image:"assets/drone.webp",tools:"Hard-surface design",description:"A compact robotic drone concept with modular components.",demo:true},
 {id:"facility",title:"Research Facility",category:"game",image:"assets/facility.webp",tools:"Interior environment",description:"A cinematic research facility with industrial lighting and energy conduits.",demo:true},
 {id:"hangar",title:"Silent Hangar",category:"game",image:"assets/hangar.webp",tools:"Environment design",description:"An abandoned spacecraft hangar on a distant rocky moon.",demo:true},
 {id:"vehicles",title:"Vehicle Explorations",category:"concept",image:"assets/vehicles.webp",tools:"Mechanical studies",description:"A collection of concept sketches exploring futuristic industrial vehicles.",demo:true},
 {id:"temple",title:"The Forgotten Temple",category:"concept",image:"assets/temple.webp",tools:"Environment concept",description:"An atmospheric landscape study of ancient ruins and immense mountains.",demo:true}
 ]
};

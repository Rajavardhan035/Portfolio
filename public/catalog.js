const catalog=[
{
 repo:'https://github.com/Rajavardhan035/4WD-ROBO-HOME-ASSISTANT',id:'4wd-robot',title:['4WD Home','Assistant Robot'],category:'Robotics',summary:'A Raspberry Pi rover that measures the space ahead and steers around obstacles indoors.',
 stack:['Raspberry Pi 4','Python','RPi.GPIO','HC-SR04','L298N'],
 intro:'I wanted the rover to make a simple decision as it moves. Can it keep going straight, or does it need to turn? I connected a distance sensor to a four-wheel chassis so the robot can respond to a wall in its path.',
 steps:[
 ['Measure the gap','The HC-SR04 sends out an ultrasonic pulse. The time it takes the echo to return tells the Raspberry Pi how far away the obstacle is.'],
 ['Choose a direction','A Python loop checks the forward clearance repeatedly. When the path narrows, the controller changes the drive signal to steer away.'],
 ['Drive the wheels','The Pi sends GPIO signals to an L298N motor driver. Pulse-width modulation varies the power delivered to the motors, letting the chassis turn in an arc.']]
},
{
 repo:'https://github.com/dkiranmai6139-pixel/Offline-Multimodal---RAG',id:'rag-system',title:['Hybrid RAG Search Engine','(Offline AI)'],category:'Information retrieval',summary:'Search local files by exact words or by meaning, then get an answer grounded in the matching material.',
 stack:['Python','LangChain','ChromaDB','BM25','Vector embeddings'],
 intro:'A filename rarely tells me where I saw an idea. I built a local retrieval-augmented generation system so I can ask a question about a folder of PDFs, text documents, images and videos while keeping the files on my machine.',
 steps:[
 ['Index a folder','The Python workflow prepares local material for search. Vector embeddings represent the meaning of the indexed content, and ChromaDB stores them for retrieval.'],
 ['Combine two searches','BM25 finds exact terms, which helps with names and technical phrases. Dense vector search finds related material even when my question uses different words.'],
 ['Answer from the matches','The system brings the relevant results together as context for the local model. It can then generate an answer without sending the source files to a remote service.']]
},
{
 repo:'https://github.com/Rajavardhan035/AI-ASSISTANT',id:'ai-assistant',title:['Desktop Voice','Assistant'],category:'Speech recognition',summary:'Open an app, play a video or look something up with a voice command and hear the response aloud.',
 stack:['Python','SpeechRecognition','pyttsx3','PyAudio','OS & subprocess'],
 intro:'I built a hands-free way to handle routine desktop tasks. A request to open Calculator starts a local program, while a question about a topic can trigger a Wikipedia lookup.',
 steps:[
 ['Listen for a command','PyAudio captures microphone input. The SpeechRecognition library uses Google’s speech service to turn the recording into text.'],
 ['Route the request','A keyword check selects the action. Python can launch Chrome, Notepad, Calculator or VS Code, run a Google search, play a YouTube video or fetch a Wikipedia summary.'],
 ['Speak the result','The assistant uses pyttsx3 to read the result or confirm the action, then listens again. Speech output works offline. Google speech recognition and web requests need a connection.']]
},
{
 repo:'https://github.com/Rajavardhan035/Smart-waste-management',id:'smart-waste',title:['Smart Waste','Routing'],category:'Smart cities',summary:'Simulated sensors show which bins are filling up so collection trucks can plan a shorter route.',
 stack:['Python','Flask','IoT simulation','Route optimization'],
 intro:'A fixed collection schedule can send a truck to a nearly empty bin while another one is close to overflowing. I built a simulation that uses fill levels across city zones to decide which stops need attention.',
 steps:[
 ['Simulate the sensors','Virtual ultrasonic sensors report the changing fill level of each bin. This lets me model different collection needs without installing hardware across a city.'],
 ['Identify priority stops','A Python backend built with Flask processes the readings and flags bins at risk of overflowing. These locations become stops for the collection truck.'],
 ['Recalculate the route','The routing engine uses the selected locations to find a shorter collection path. As the readings change, the engine can update the route.']]
},
{
 repo:'https://github.com/Rajavardhan035/PERN-APP',id:'restaurant-finder',title:['Restaurant','Finder'],category:'Full-stack web',summary:'Find nearby restaurants, compare price ranges and read reviews before choosing where to eat.',
 stack:['PostgreSQL','Express.js','React','Node.js'],
 intro:'I built a restaurant search app that puts location, price and diner feedback together. It uses the PERN stack to connect the search interface to a relational database of restaurants and reviews.',
 steps:[
 ['Narrow the choices','The React interface lets diners search by location and filter by price range. Changing a filter requests a new set of matching restaurants.'],
 ['Query the database','An Express API running on Node.js handles search requests. PostgreSQL stores restaurant records and connects each listing to its reviews.'],
 ['Share feedback','Diners can rate a restaurant and leave a written review. The listing reflects new ratings so the next visitor can compare options.']]
},{
 repo:'https://github.com/Rajavardhan035/Auto-mail-sender',id:'auto-mail-sender',title:['Auto Mail','Sender'],category:'Desktop automation',summary:'Match certificates to recipients, preview personalized emails and track each send from one Windows app.',
 stack:['Python','PySide6','SQLite','Pandas','OpenPyXL','Brevo SMTP','Resend API','PyInstaller'],
 intro:'Sending certificates after an event means pairing every email address with the right file. I built Auto Mail Sender to handle those matches in batches and keep a record of which messages need attention.',
 steps:[
 ['Match each certificate','The app reads the recipient list and uses names or registration IDs to pair each email address with a PDF or PNG certificate.'],
 ['Preview the email','An HTML editor fills in the recipient’s name and certificate details. A live preview and a dry run let me check the batch before sending.'],
 ['Send and review','Brevo SMTP or the Resend API handles delivery. A local SQLite log records sent, failed, skipped and dry-run entries so I can review the batch afterward.']]
}]
const repos='https://github.com/Rajavardhan035?tab=repositories'
const repoButton=item=>'<a class="repo" target="_blank" rel="noopener" href="'+(item.repo||repos)+'">'+(item.repo?'View repository':'GitHub repos')+' ↗</a>'
const tags=list=>'<div class="tags">'+list.map(s=>'<code>'+s+'</code>').join('')+'</div>'
const detailURL=i=>'project-'+catalog[i].id+'.html'

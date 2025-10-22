// DOM elements
const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const voiceBtn = document.getElementById('voice-btn');
const typingIndicator = document.getElementById('typing-indicator');
const listeningIndicator = document.getElementById('listening-indicator');

// Agricultural data
const agriculturalData = {
  greetings: {
    welcome: [
      {
        triggers: "hello",
        response: "Hello! I'm FarmMate AI, your agricultural assistant. How can I help with your farming today?"
      },
      {
        triggers: "hi",
        response: "Hi there! Ready to tackle some farming challenges? Ask me about crop diseases!"
      },
      {
        triggers: "good morning",
        response: "Good morning! A great day for farming. What crops are you working with today?"
      },
      {
        triggers: "hey",
        response: "Hey! FarmMate AI here. How can I assist with your agricultural needs?"
      }
    ],
    goodbye: [
      {
        triggers: "bye",
        response: "Goodbye! Remember to check your crops regularly. Happy farming!"
      },
      {
        triggers: "goodbye",
        response: "Farewell! May your harvest be plentiful. Come back if you need more farming advice!"
      },
      {
        triggers: "see you",
        response: "See you later! Don't hesitate to ask if you spot any disease symptoms in your crops."
      },
      {
        triggers: "thanks goodbye",
        response: "You're welcome! Wishing you success in your farming endeavors. Goodbye!"
      }
    ]
  },
  crops: [
    {
      name: "Maize",
      diseases: [
        {
          name: "Maize Lethal Necrosis (MLN)",
          keywords: ["maize lethal necrosis", "mln", "maize virus", "yellowing maize", "necrotic maize"],
          symptoms: "Yellowing and drying of leaves starting from edges, stunted growth, necrotic streaks, poor grain formation",
          prevention: [
            "Plant certified disease-free seeds",
            "Practice crop rotation with legumes",
            "Uproot and burn infected plants",
            "Control insect vectors with approved pesticides"
          ],
          explanation: "MLN is caused by two viruses working together. It spreads through insects like beetles and aphids. Early detection and removing infected plants is crucial to save your entire crop."
        },
        {
          name: "Northern Corn Leaf Blight",
          keywords: ["northern leaf blight", "maize leaf spots", "gray leaf spots", "corn blight"],
          symptoms: "Long gray-green lesions on leaves, lesions turn brown with yellow halos, complete leaf blighting in severe cases",
          prevention: [
            "Use resistant hybrid varieties",
            "Rotate crops with non-cereal plants",
            "Plow under crop residues after harvest",
            "Apply fungicides when weather favors disease"
          ],
          explanation: "This fungus survives in old crop debris. It spreads during cool, wet weather. Using resistant varieties is your best defense against this disease."
        },
        {
          name: "Fall Armyworm",
          keywords: ["fall armyworm", "armyworm", "maize worm", "caterpillar maize"],
          symptoms: "Young larvae scrape leaves creating windowpanes, older larvae cause ragged holes, severe defoliation",
          prevention: [
            "Use biopesticides like Neem extract",
            "Apply insecticides when larvae are young",
            "Practice push-pull technology with desmodium",
            "Hand-pick larvae in small farms"
          ],
          explanation: "Fall Armyworm can destroy entire fields quickly. Early detection and control of young larvae is essential. They are most active in the evening and early morning."
        }
      ]
    },
    {
      name: "Rice",
      diseases: [
        {
          name: "Rice Blast",
          keywords: ["rice blast", "rice fungus", "rice leaf spots", "rice neck rot"],
          symptoms: "Diamond-shaped lesions on leaves, neck rot causing whiteheads, node infections",
          prevention: [
            "Use blast-resistant varieties",
            "Avoid excessive nitrogen fertilizer",
            "Ensure proper water management",
            "Apply silicon fertilizers to strengthen plants"
          ],
          explanation: "Rice blast thrives in high humidity and moderate temperatures. Proper spacing and balanced fertilization can significantly reduce infection risk."
        },
        {
          name: "Brown Spot",
          keywords: ["brown spot", "rice spots", "helminthosporium", "rice leaf disease"],
          symptoms: "Small brown spots on leaves and grains, spots may have yellow halos, reduced grain quality",
          prevention: [
            "Treat seeds with fungicides",
            "Improve soil fertility with zinc",
            "Use disease-free seeds",
            "Practice field sanitation"
          ],
          explanation: "Brown spot is more severe in nutrient-deficient soils, especially lacking zinc. Healthy, well-nourished plants resist this disease better."
        }
      ]
    },
    {
      name: "Cocoa",
      diseases: [
        {
          name: "Black Pod Disease",
          keywords: ["black pod", "cocoa rot", "phytophthora", "cocoa pod rot"],
          symptoms: "Dark lesions on pods that spread rapidly, white moldy growth, complete pod rot",
          prevention: [
            "Regular pruning for good air circulation",
            "Remove and destroy infected pods",
            "Apply copper-based fungicides",
            "Maintain proper drainage in fields"
          ],
          explanation: "Black pod spreads quickly in rainy conditions. Regular harvesting and removing diseased pods prevents the fungus from spreading to healthy ones."
        },
        {
          name: "Swollen Shoot Virus",
          keywords: ["swollen shoot", "cocoa virus", "leaf discoloration", "cocoa tree decline"],
          symptoms: "Swelling of stems and roots, red vein banding on leaves, tree decline and death",
          prevention: [
            "Remove and destroy infected trees",
            "Use virus-free planting materials",
            "Control mealybug vectors",
            "Maintain buffer zones between farms"
          ],
          explanation: "This virus is spread by mealybugs. Once a tree is infected, it must be removed immediately to protect neighboring trees."
        }
      ]
    },
    {
      name: "Cassava",
      diseases: [
        {
          name: "Cassava Mosaic Disease",
          keywords: ["cassava mosaic", "leaf curl", "cassava virus", "cassava leaf disease"],
          symptoms: "Mosaic patterns on leaves, leaf distortion, stunted growth, reduced root yield",
          prevention: [
            "Use resistant or tolerant varieties",
            "Plant disease-free stem cuttings",
            "Rogue infected plants early",
            "Control whitefly populations"
          ],
          explanation: "This virus is transmitted by whiteflies. Using clean planting material and resistant varieties is essential for control."
        },
        {
          name: "Cassava Brown Streak Disease",
          keywords: ["brown streak", "root rot", "cassava root disease", "cassava necrosis"],
          symptoms: "Yellow patches on leaves, brown streaks in roots, root necrosis and rot",
          prevention: [
            "Use tolerant varieties",
            "Practice clean planting material",
            "Rotate with non-host crops",
            "Control whitefly vectors"
          ],
          explanation: "This disease affects the roots, making them unusable. It's also spread by whiteflies, so controlling these insects is crucial."
        }
      ]
    },
    {
      name: "Yam",
      diseases: [
        {
          name: "Yam Anthracnose",
          keywords: ["yam anthracnose", "leaf spots", "yam fungus", "yam leaf disease"],
          symptoms: "Dark sunken spots on leaves and stems, leaf yellowing and drop, vine dieback",
          prevention: [
            "Use disease-free planting materials",
            "Practice crop rotation",
            "Apply fungicides during rainy season",
            "Ensure good field drainage"
          ],
          explanation: "Anthracnose spreads rapidly during wet weather. Proper vine support and good air circulation help reduce disease severity."
        },
        {
          name: "Yam Mosaic Virus",
          keywords: ["yam mosaic", "virus", "leaf mottle", "yam virus"],
          symptoms: "Light and dark green mosaic patterns on leaves, leaf distortion, stunted growth",
          prevention: [
            "Use virus-free planting material",
            "Control aphid vectors",
            "Remove infected plants",
            "Practice strict field hygiene"
          ],
          explanation: "This virus reduces yam yields significantly. It's spread by aphids, so controlling these insects helps prevent infection."
        }
      ]
    }
  ]
};

// Speech recognition setup
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition;
let isTyping = false;

if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';
    
    recognition.onstart = function() {
        voiceBtn.classList.add('listening');
        showListeningIndicator();
    };
    
    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript;
        userInput.value = transcript;
        hideListeningIndicator();
        handleUserMessage(transcript);
        voiceBtn.classList.remove('listening');
    };
    
    recognition.onerror = function(event) {
        console.error('Speech recognition error', event.error);
        voiceBtn.classList.remove('listening');
        hideListeningIndicator();
        addMessage("Sorry, I didn't catch that. Could you try again?", 'bot');
    };
    
    recognition.onend = function() {
        voiceBtn.classList.remove('listening');
        hideListeningIndicator();
    };
} else {
    voiceBtn.disabled = true;
    voiceBtn.title = "Speech recognition not supported in this browser";
}

// Speech synthesis setup
const synth = window.speechSynthesis;
let isSpeaking = false;

// Event listeners
sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

voiceBtn.addEventListener('click', toggleVoiceRecognition);

// Functions
function sendMessage() {
    const message = userInput.value.trim();
    if (message) {
        handleUserMessage(message);
        userInput.value = '';
    }
}

function handleUserMessage(message) {
    addMessage(message, 'user');
    showTypingIndicator();
    
    // Simulate processing time
    setTimeout(() => {
        hideTypingIndicator();
        const response = generateResponse(message);
        typeMessage(response, 'bot');
    }, 500);
}

function toggleVoiceRecognition() {
    if (recognition) {
        if (voiceBtn.classList.contains('listening')) {
            recognition.stop();
        } else {
            recognition.start();
        }
    }
}

function addMessage(text, sender) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message');
    messageElement.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
    
    if (typeof text === 'string') {
        messageElement.innerHTML = formatMessage(text);
    } else {
        messageElement.appendChild(text);
    }
    
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function typeMessage(text, sender) {
    isTyping = true;
    const messageElement = document.createElement('div');
    messageElement.classList.add('message');
    messageElement.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
    
    const typingText = document.createElement('span');
    typingText.classList.add('typing-text');
    messageElement.appendChild(typingText);
    
    const cursor = document.createElement('span');
    cursor.classList.add('cursor');
    messageElement.appendChild(cursor);
    
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    let index = 0;
    const formattedText = formatMessage(text);
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = formattedText;
    const plainText = tempDiv.textContent || tempDiv.innerText || '';
    
    function typeCharacter() {
        if (index < plainText.length && isTyping) {
            typingText.textContent += plainText.charAt(index);
            chatMessages.scrollTop = chatMessages.scrollHeight;
            index++;
            setTimeout(typeCharacter, 10); // Faster typing speed
        } else {
            cursor.remove();
            // Replace the typed text with formatted HTML
            messageElement.innerHTML = formattedText;
            isTyping = false;
            speakResponse(plainText);
        }
    }
    
    typeCharacter();
}

function formatMessage(text) {
    // Convert line breaks to <br> and basic formatting
    return text.replace(/\n/g, '<br>')
               .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
               .replace(/\*(.*?)\*/g, '<em>$1</em>');
}

function showListeningIndicator() {
    listeningIndicator.style.display = 'block';
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideListeningIndicator() {
    listeningIndicator.style.display = 'none';
}

function showTypingIndicator() {
    typingIndicator.style.display = 'block';
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTypingIndicator() {
    typingIndicator.style.display = 'none';
}

function speakResponse(text) {
    if (synth && text && !isSpeaking) {
        // Cancel any ongoing speech
        synth.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.0; // Slightly faster speech
        utterance.pitch = 1;
        utterance.volume = 0.8;
        
        // Add visual indicator when speaking
        const lastBotMessage = document.querySelector('.bot-message:last-child');
        if (lastBotMessage) {
            lastBotMessage.classList.add('voice-playing');
        }
        
        utterance.onstart = function() {
            isSpeaking = true;
        };
        
        utterance.onend = function() {
            isSpeaking = false;
            if (lastBotMessage) {
                lastBotMessage.classList.remove('voice-playing');
            }
        };
        
        synth.speak(utterance);
    }
}

function generateResponse(userMessage) {
    const message = userMessage.toLowerCase().trim();
    
    // Check for greetings
    for (let greeting of agriculturalData.greetings.welcome) {
        if (message.includes(greeting.triggers) || 
            message.includes('hello') || 
            message.includes('hi') || 
            message.includes('hey')) {
            return getRandomResponse(agriculturalData.greetings.welcome);
        }
    }
    
    // Check for goodbye
    for (let goodbye of agriculturalData.greetings.goodbye) {
        if (message.includes(goodbye.triggers) || 
            message.includes('bye') || 
            message.includes('goodbye') || 
            message.includes('see you')) {
            return getRandomResponse(agriculturalData.greetings.goodbye);
        }
    }
    
    // Check for crop diseases
    for (let crop of agriculturalData.crops) {
        for (let disease of crop.diseases) {
            for (let keyword of disease.keywords) {
                if (message.includes(keyword)) {
                    return formatDiseaseResponse(crop, disease);
                }
            }
        }
    }
    
    // Check for general crop queries
    for (let crop of agriculturalData.crops) {
        if (message.includes(crop.name.toLowerCase())) {
            const diseaseNames = crop.diseases.map(d => d.name).join(', ');
            return `I have information about ${crop.name} diseases including: ${diseaseNames}. Ask me about any specific disease for detailed prevention methods. For example: "Tell me about ${crop.diseases[0].name.toLowerCase()}"`;
        }
    }
    
    // Check for general agricultural terms
    if (message.includes('disease') || message.includes('pest') || message.includes('problem')) {
        return "I can help with crop diseases! Please tell me which crop you're concerned about: maize, rice, cocoa, cassava, or yam?";
    }
    
    if (message.includes('fertilizer') || message.includes('fertiliser') || message.includes('nutrient')) {
        return "For fertilizer recommendations, it's best to conduct soil testing first. Generally, use balanced NPK fertilizers and organic manure for better soil health. Different crops have specific nutrient needs.";
    }
    
    if (message.includes('weather') || message.includes('rain') || message.includes('season')) {
        return "In Ghana, the main cropping season is from April to July. Monitor local weather forecasts and plant at the onset of rains for best results. Different crops have optimal planting times.";
    }
    
    // Default agricultural response
    const defaultResponses = [
        "I specialize in helping Ghanaian farmers with crop diseases. You can ask me about maize, rice, cocoa, cassava, or yam diseases and their prevention.",
        "As FarmMate AI, I'm here to help with agricultural advice. Try asking me about specific crop diseases or farming challenges you're facing.",
        "I can provide information about common crop diseases in Ghana and how to prevent them. Which crop are you concerned about?",
        "For better assistance, please specify which crop (maize, rice, cocoa, cassava, or yam) and what disease or issue you're dealing with.",
        "Try asking me about: 'maize diseases', 'cocoa black pod', 'cassava mosaic', or 'yam anthracnose' for specific information."
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

function getRandomResponse(responses) {
    const randomIndex = Math.floor(Math.random() * responses.length);
    return responses[randomIndex].response;
}

function formatDiseaseResponse(crop, disease) {
    let response = `**${disease.name}** in ${crop.name}\n\n`;
    response += `**Symptoms:** ${disease.symptoms}\n\n`;
    response += `**Prevention Methods:**\n• ${disease.prevention.join('\n• ')}\n\n`;
    response += `**Explanation:** ${disease.explanation}`;
    
    return response;
}

// Stop typing when new message is sent
userInput.addEventListener('input', function() {
    isTyping = false;
});

// Initialize with welcome message
window.addEventListener('load', function() {
    console.log("FarmMate AI initialized successfully!");
});
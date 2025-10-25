$(document).ready(function() {
    // Piano key mapping - button ID to audio file
    const pianoKeyMap = {
        'g3': './sounds/piano-g3.wav',
        'gb3': './sounds/piano-gs3.wav',  
        'a3': './sounds/piano-a3.wav',
        'ab3': './sounds/piano-as3.wav',
        'b3': './sounds/piano-b3.wav',
        'c4': './sounds/piano-c4.wav',
        'cb4': './sounds/piano-cs4.wav',
        'd4': './sounds/piano-d4.wav',
        'db4': './sounds/piano-ds4.wav',
        'e4': './sounds/piano-e4.wav',
        'f4': './sounds/piano-f4.wav',
        'fb4': './sounds/piano-fs4.wav',
        'g4': './sounds/piano-g4.wav',
        'gb4': './sounds/piano-gs4.wav',
        'a4': './sounds/piano-a4.wav',
        'ab4': './sounds/piano-as4.wav',//ikgjkgf
        'b4': './sounds/piano-b4.wav',
        'c5': './sounds/piano-c5.wav',
        'cb5': './sounds/piano-cs5.wav',
        'd5': './sounds/piano-d5.wav',
        'db5': './sounds/piano-ds5.wav',
        'e5': './sounds/piano-e5.wav'
    };
    
    // Keyboard key mapping
    const keyboardMap = {
        'CapsLock': 'g3',
        'q': 'gb3',
        'a': 'a3',
        'w': 'ab3',
        's': 'b3',
        'd': 'c4',
        'r': 'cb4',
        'f': 'd4',
        't': 'db4',
        'g': 'e4',
        'h': 'f4',
        'u': 'fb4',
        'j': 'g4',
        'i': 'gb4',
        'k': 'a4',
        'o': 'ab4',
        'l': 'b4',
        ';': 'c5',
        '[': 'cb5',
        "'": 'd5',
        ']': 'db5',
        '\\': 'e5'
    };
    
    // Add click event listeners to all piano keys
    $('.key').on('click', function() {
        const buttonId = $(this).attr('id');
        const audioFile = pianoKeyMap[buttonId];
        
        if (audioFile) {
            // Add pressed class for visual feedback
            $(this).addClass('pressed');
            
            // Play the sound
            playSound(audioFile, buttonId);
            
            // Remove pressed class after a short delay
            setTimeout(() => {
                $(this).removeClass('pressed');
            }, 150);
            
            console.log(`Clicked: ${buttonId} - Playing: ${audioFile}`);
        } else {
            console.error(`No audio file mapped for button: ${buttonId}`);
        }
    });
    
    // Add keyboard event listeners
    $(document).on('keydown', function(event) {
        const keyCode = event.key;
        const buttonId = keyboardMap[keyCode];
        
        if (buttonId) {
            // Prevent default behavior for piano keys
            event.preventDefault();
            
            // Find the button and add pressed class
            const button = $(`#${buttonId}`);
            if (button.length > 0) {
                button.addClass('pressed');
                
                // Play the sound
                const audioFile = pianoKeyMap[buttonId];
                playSound(audioFile, buttonId);
                
                console.log(`Pressed: ${keyCode} → ${buttonId} - Playing: ${audioFile}`);
            }
        }
    });
    
    // Remove pressed class when key is released
    $(document).on('keyup', function(event) {
        const keyCode = event.key;
        const buttonId = keyboardMap[keyCode];
        
        if (buttonId) {
            const button = $(`#${buttonId}`);
            if (button.length > 0) {
                button.removeClass('pressed');
            }
        }
    });
    
    // Function to play sound
    function playSound(audioFile, buttonId) {
        try {
            const audio = new Audio(audioFile);
            audio.play().then(() => {
                console.log(`Audio played successfully: ${buttonId}`);
            }).catch(error => {
                console.error(`Error playing audio for ${buttonId}:`, error);
            });
        } catch (error) {
            console.error(`Error creating audio for ${buttonId}:`, error);
        }
    }
    
    // Prevent context menu on right click
    $(document).on('contextmenu', function(event) {
        event.preventDefault();
    });
    
    console.log('Piano event listeners initialized!');
    console.log(`Total keys found: ${$('.key').length}`);
    console.log('Piano key map:', pianoKeyMap);
    console.log('Keyboard map:', keyboardMap);
});


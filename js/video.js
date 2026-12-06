var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window")

});

video = document.querySelector("#player1");

video.autoplay = false;
video.loop = false;

var volumeDisplay = document.querySelector("#volume");


// Location Based
document.querySelector("#play").addEventListener("click", function() {
 	video.play();
	console.log("Play Video");
});

document.querySelector("#pause").addEventListener("click", function() {
 	video.pause();
	console.log("Pause Video");
});

document.querySelector("#slower").addEventListener("click", function() {
 	video.playbackRate *= 0.9;
	console.log("New playback speed: " + video.playbackRate);
});

document.querySelector("#faster").addEventListener("click", function() {
 	video.playbackRate /= 0.9;
	console.log("New playback speed: " + video.playbackRate);
});

document.querySelector("#skip").addEventListener("click", function() {
 	if (video.currentTime + 10 > video.duration) {
		video.currentTime = 0;
	} else {
		video.currentTime += 10;
	}
	console.log("Current Time: " + video.currentTime);
});


// Volume Based
document.querySelector("#mute").addEventListener("click", function() {
 	video.muted = !video.muted;
	if (video.muted) {
		document.querySelector("#mute").textContent = "Unmute";
	} else {
		document.querySelector("#mute").textContent = "Mute";
	}
});

document.querySelector("#slider").addEventListener("input", function() {
	video.volume = this.value / 100;
	volumeDisplay.textContent = Math.round(video.volume * 100) + "%";
});


// Buttons
document.querySelector("#vintage").addEventListener("click", function() {
 	video.classList.add("oldSchool");
});

document.querySelector("#orig").addEventListener("click", function() {
 	video.classList.remove("oldSchool");
});

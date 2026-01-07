function updateTime() {
	const now = new Date();
	document.getElementById('timestamp').innerHTML = 
		'Server time: ${now.toLocaleString()}';
}

updateTime();

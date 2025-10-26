document.getElementById('resume-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  const summary = document.getElementById('summary').value;
  const skills = document.getElementById('skills').value.split(',').map(s => s.trim()).filter(Boolean);
  const experience = document.getElementById('experience').value;
  const education = document.getElementById('education').value;

  const preview = `
    <h2>${name}</h2>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <h3>Professional Summary</h3>
    <p>${summary}</p>
    <h3>Skills</h3>
    <ul>${skills.map(s => `<li>${s}</li>`).join('')}</ul>
    <h3>Experience</h3>
    <p>${experience}</p>
    <h3>Education</h3>
    <p>${education}</p>
  `;
  document.getElementById('resume-preview').innerHTML = preview;
});

// PDF Download
document.getElementById('download-pdf').addEventListener('click', () => {
  const content = document.getElementById('resume-preview').innerHTML;
  const blob = new Blob([content], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'resume.html';
  a.click();
  URL.revokeObjectURL(url);
});

// Mock AI button
document.getElementById('generate-ai').addEventListener('click', async () => {
  const summary = await generateAISummary();
  document.getElementById('summary').value = summary;
});

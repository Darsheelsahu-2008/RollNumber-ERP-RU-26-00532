// Load the portfolio details from student.json (works when hosted on GitHub Pages or served locally).
fetch('student.json')
  .then(response => { if (!response.ok) throw new Error('Student data file not found'); return response.json(); })
  .then(student => {
    document.title = `${student.name} | Portfolio`;
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
    const emailLink = document.getElementById('emailLink');
    if (emailLink && student.email) { emailLink.href = `mailto:${student.email}`; emailLink.textContent = `Email: ${student.email}`; }
  })
  .catch(() => { document.getElementById('year').textContent = new Date().getFullYear(); });

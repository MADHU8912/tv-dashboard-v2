const express = require('express');
    const config = {};

    if (JENKINS_USER && JENKINS_TOKEN) {
      config.auth = {
        username: JENKINS_USER,
        password: JENKINS_TOKEN
      };
    }

    const response = await axios.get(url, config);
    const data = response.data;

    res.json({
      jobName: data.fullDisplayName || JENKINS_JOB,
      buildNumber: data.number,
      result: data.result || 'RUNNING',
      building: data.building,
      timestamp: data.timestamp,
      duration: data.duration,
      url: data.url
    });
  } catch (error) {
    res.json({
      jobName: JENKINS_JOB,
      buildNumber: 'N/A',
      result: 'UNAVAILABLE',
      building: false,
      timestamp: Date.now(),
      duration: 0,
      error: 'Could not fetch Jenkins data. Check JENKINS_URL, job name, user and token.'
    });
  }
});

app.get('/api/docker', (req, res) => {
  exec('docker ps --format "{{.Names}}|{{.Image}}|{{.Status}}|{{.Ports}}"', (error, stdout) => {
    if (error) {
      return res.json({
        available: false,
        containers: [],
        error: 'Docker command failed. Make sure Docker is installed and running.'
      });
    }

    const lines = stdout.trim() ? stdout.trim().split('\n') : [];
    const containers = lines.map(line => {
      const [name, image, status, ports] = line.split('|');
      return { name, image, status, ports };
    });

    return res.json({
      available: true,
      count: containers.length,
      containers
    });
  });
});

app.get('/api/metrics', (req, res) => {
  const cpuUsage = Math.floor(Math.random() * 40) + 20;
  const ramUsage = Math.floor(Math.random() * 35) + 30;
  const networkUsage = Math.floor(Math.random() * 50) + 10;
  const buildsToday = Math.floor(Math.random() * 15) + 1;
  const alerts = Math.floor(Math.random() * 4);

  res.json({
    cpuUsage,
    ramUsage,
    networkUsage,
    buildsToday,
    alerts,
    updatedAt: new Date().toLocaleTimeString()
  });
});

app.listen(PORT, () => {
  console.log(`TV Dashboard running on http://localhost:${PORT}`);
});
const { execSync } = require('child_process');
const path = require('path');

console.log('🚀 Starting setup process...');

try {
  // Create a temporary setup script in the server directory
  const serverSetupScript = `
const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config({ path: './config.env' });

async function setup() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/event-management');
    console.log('✅ Connected to MongoDB');

    // Check if admin user already exists
    const existingAdmin = await User.findOne({ role: 'admin' });
    if (existingAdmin) {
      console.log('👤 Admin user already exists');
      console.log(\`Email: \${existingAdmin.email}\`);
      console.log(\`Name: \${existingAdmin.name}\`);
      return;
    }

    // Create admin user
    console.log('👤 Creating admin user...');
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@eventhub.com',
      password: 'admin123',
      role: 'admin'
    });

    await adminUser.save();
    console.log('✅ Admin user created successfully!');
    console.log('📧 Email: admin@eventhub.com');
    console.log('🔑 Password: admin123');
    console.log('⚠️  Please change these credentials after first login!');

  } catch (error) {
    console.error('❌ Setup failed:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

setup();
`;

  // Write the script to server directory
  const fs = require('fs');
  const tempSetupPath = path.join(__dirname, 'server', 'temp-setup.js');
  fs.writeFileSync(tempSetupPath, serverSetupScript);

  // Run the setup script from server directory
  console.log('📁 Running setup from server directory...');
  execSync('node temp-setup.js', { 
    cwd: path.join(__dirname, 'server'),
    stdio: 'inherit'
  });

  // Clean up temporary file
  fs.unlinkSync(tempSetupPath);
  console.log('✅ Setup completed successfully!');

} catch (error) {
  console.error('❌ Setup failed:', error.message);
  console.log('💡 Make sure you have run "npm run install-all" first!');
}

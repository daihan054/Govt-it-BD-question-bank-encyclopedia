const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);
const inRoot = dir => new RegExp('^' + path.join(__dirname, dir).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([/\\\\].*)?$');
config.resolver.blockList = ['tracker', 'exams', 'vendor', 'scripts', '__pycache__'].map(inRoot);

module.exports = withNativeWind(config, { input: './src/global.css' });

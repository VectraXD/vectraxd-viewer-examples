/*
 * Copyright (c) 2020-present Prolincur Technologies LLP.
 * SPDX-License-Identifier: MIT
 */

const path = require('path')
const webpack = require('webpack')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const CopyPlugin = require('copy-webpack-plugin')

require('dotenv').config()

const isDev = process.env.NODE_ENV !== 'production'

// The whole process.env as one object (like CRA): an unset REACT_APP_* reads as undefined
// instead of leaving `process` in the bundle
const envVars = {
  'process.env': JSON.stringify({
    ...Object.fromEntries(Object.entries(process.env).filter(([k]) => k.startsWith('REACT_APP_'))),
    NODE_ENV: isDev ? 'development' : 'production',
  }),
}

module.exports = {
  mode: isDev ? 'development' : 'production',
  entry: './src/index.js',
  devtool: 'source-map',
  output: {
    path: path.resolve(__dirname, 'build'),
    filename: '[name].[contenthash].js',
    clean: true,
    publicPath: '/',
  },
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
    fullySpecified: false,
    conditionNames: ['import', 'require', 'default'],
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        resolve: { fullySpecified: false },
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env', '@babel/preset-react'],
          },
        },
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
      {
        test: /\.(png|jpe?g|gif|svg)$/i,
        type: 'asset/inline',
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({ template: './public/index.html' }),
    // public/ (boom-box-model.glb) into the build; the dev server serves it as is
    new CopyPlugin({ patterns: [{ from: 'public', globOptions: { ignore: ['**/index.html'] } }] }),
    new webpack.DefinePlugin(envVars),
  ],
  devServer: {
    port: 5531,
    historyApiFallback: true,
    hot: true,
    open: true,
    client: { overlay: false },
  },
}

# bootstrap-waitingfor

"Waiting for..." modal dialog with progress bar for Bootstrap.

See this plugin in action:rocket:: http://bootsnipp.com/snippets/featured/quotwaiting-forquot-modal-dialog

## Features

* AMD-compatible
* Configurable

## Installing

### With bower

You can install this module with bower `bower install bootstrap-waitingfor` and include the files from `build` directory.

### With npm

You can install this module with npm `npm install --save bootstrap-waitingfor` and include it as shown:

```js
const waitingDialog = require('bootstrap-waitingfor');
```

## Using

In your javascript code write something like this:
```js
waitingDialog.show('I\'m waiting');
setTimeout(function () {
  waitingDialog.hide();
}, 1000);
```

If you want to change the appearance of the modal, you can pass additional options:

```js
waitingDialog.show('I\'m waiting', {
  dialogSize: 'm',
  progressType: 'success'
});
setTimeout(function () {
  waitingDialog.hide();
}, 1000);
```
possible options for `dialogSize` are 
* `sm` - small
* `m` - normal
* `lg` - large

possible options for progressType are
* `success`
* `danger`
* `warning`
* `info`

## Contributing

Install Node.js 22.13 or later, then run these commands from the project directory:

```sh
npm ci --ignore-scripts
./node_modules/.bin/playwright install chromium
./node_modules/.bin/gulp
npm test
```

The local Gulp build checks code style and generates the files in `build`. The browser tests run the existing dialog suite in headless Chromium. Before submitting a pull request, ensure both the build and tests pass.

## Examples

HTML page example:
```html
<html>
<head>
  <meta charset="utf-8">
  <title>boostrap-waitingfor</title>
  <link href="bower_components/bootstrap/dist/css/bootstrap.css" rel="stylesheet" />
  <link href="bower_components/bootstrap/dist/css/bootstrap-theme.css" rel="stylesheet" />
</head>
<body>
  <script src="../bower_components/jquery/dist/jquery.min.js"></script>
  <script src="../bower_components/bootstrap/dist/js/bootstrap.min.js"></script>
  <script src="../build/bootstrap-waitingfor.js"></script>
</body>
</html>
```

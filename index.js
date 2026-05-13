(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"index_atlas_1", frames: [[551,1082,674,194],[1227,1082,622,194],[551,1278,565,194],[1118,1278,565,194],[0,1474,565,194],[0,1082,549,350],[0,0,1920,1080]]},
		{name:"index_atlas_2", frames: [[0,0,1920,1080]]},
		{name:"index_atlas_3", frames: [[0,0,1920,1080]]},
		{name:"index_atlas_4", frames: [[0,0,2048,1254]]},
		{name:"index_atlas_5", frames: [[0,0,2048,1365]]}
];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.CachedBmp_10 = function() {
	this.initialize(ss["index_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_9 = function() {
	this.initialize(ss["index_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_8 = function() {
	this.initialize(ss["index_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_7 = function() {
	this.initialize(ss["index_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_6 = function() {
	this.initialize(ss["index_atlas_1"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap1 = function() {
	this.initialize(ss["index_atlas_3"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap13 = function() {
	this.initialize(ss["index_atlas_2"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap3 = function() {
	this.initialize(ss["index_atlas_1"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap5 = function() {
	this.initialize(ss["index_atlas_4"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap8 = function() {
	this.initialize(ss["index_atlas_5"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap9 = function() {
	this.initialize(ss["index_atlas_1"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.Symbol5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Bitmap13();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol5, new cjs.Rectangle(0,0,1920,1080), null);


(lib.Symbol4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Bitmap9();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol4, new cjs.Rectangle(0,0,1920,1080), null);


(lib.Symbol3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Bitmap8();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol3, new cjs.Rectangle(0,0,2048,1365), null);


(lib.Symbol2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Bitmap5();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol2, new cjs.Rectangle(0,0,2048,1254), null);


(lib.Symbol1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Bitmap1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol1, new cjs.Rectangle(0,0,1920,1080), null);


// stage content:
(lib.index = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.instance = new lib.CachedBmp_10();
	this.instance.setTransform(1594.3,46.5,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_9();
	this.instance_1.setTransform(1264.6,46.5,0.5,0.5);

	this.instance_2 = new lib.CachedBmp_8();
	this.instance_2.setTransform(966.5,46.5,0.5,0.5);

	this.instance_3 = new lib.CachedBmp_7();
	this.instance_3.setTransform(666.7,46.5,0.5,0.5);

	this.instance_4 = new lib.CachedBmp_6();
	this.instance_4.setTransform(469.85,46.5,0.5,0.5);

	this.instance_5 = new lib.Bitmap3();
	this.instance_5.setTransform(42,6,0.5545,0.5283);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(50));

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#252525").ss(1,1,1).p("ECVvAQAMkq7AAAIgiAAIAA//IAiAAMEq7AAA");
	this.shape.setTransform(958.3,102.425);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("ECVNAQAMkq7AAAIAA//MEq7AAAIAiAAIAAf/g");
	this.shape_1.setTransform(961.7,102.425);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(50));

	// Layer_9
	this.instance_6 = new lib.Symbol5();
	this.instance_6.setTransform(-1143,1825,1,1,0,0,0,960,540);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1).to({x:-1070.45,y:1785.85},0).wait(1).to({x:-997.95,y:1746.75},0).wait(1).to({x:-925.4,y:1707.6},0).wait(1).to({x:-852.9,y:1668.5},0).wait(1).to({x:-780.4,y:1629.35},0).wait(1).to({x:-707.85,y:1590.25},0).wait(1).to({x:-635.35,y:1551.15},0).wait(1).to({x:-562.85,y:1512},0).wait(1).to({x:-490.3,y:1472.9},0).wait(1).to({x:-417.8,y:1433.75},0).wait(1).to({x:-345.3,y:1394.65},0).wait(1).to({x:-272.75,y:1355.55},0).wait(1).to({x:-200.25,y:1316.4},0).wait(1).to({x:-127.75,y:1277.3},0).wait(1).to({x:-55.2,y:1238.15},0).wait(1).to({x:17.3,y:1199.05},0).wait(1).to({x:89.8,y:1159.9},0).wait(1).to({x:162.35,y:1120.8},0).wait(1).to({x:234.85,y:1081.7},0).wait(1).to({x:307.35,y:1042.55},0).wait(1).to({x:379.9,y:1003.45},0).wait(1).to({x:452.4,y:964.3},0).wait(1).to({x:524.9,y:925.2},0).wait(1).to({x:597.45,y:886.1},0).wait(1).to({x:669.95,y:846.95},0).wait(1).to({x:742.45,y:807.85},0).wait(1).to({x:815,y:768.7},0).wait(1).to({x:887.5,y:729.6},0).wait(1).to({x:960,y:690.5},0).wait(21));

	// Layer_6
	this.instance_7 = new lib.Symbol4();
	this.instance_7.setTransform(2984,-451,1,1,0,0,0,960,540);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1).to({x:2866.25,y:-374.35},0).wait(1).to({x:2748.5,y:-297.75},0).wait(1).to({x:2630.75,y:-221.15},0).wait(1).to({x:2513,y:-144.55},0).wait(1).to({x:2395.3,y:-67.95},0).wait(1).to({x:2277.55,y:8.65},0).wait(1).to({x:2159.8,y:85.25},0).wait(1).to({x:2042.05,y:161.85},0).wait(1).to({x:1924.3,y:238.45},0).wait(1).to({x:1806.6,y:315.05},0).wait(1).to({x:1688.85,y:391.65},0).wait(1).to({x:1571.1,y:468.25},0).wait(1).to({x:1453.35,y:544.8},0).wait(1).to({x:1335.6,y:621.4},0).wait(1).to({x:1217.9,y:698.05},0).wait(1).to({x:1100.15,y:774.65},0).wait(1).to({x:982.4,y:851.25},0).wait(1).to({x:864.7,y:927.85},0).wait(1).to({x:746.95,y:1004.45},0).wait(1).to({x:629.25,y:1081.05},0).wait(1).to({x:511.5,y:1157.65},0).wait(1).to({x:393.75,y:1234.25},0).wait(1).to({x:276,y:1310.85},0).wait(1).to({x:158.25,y:1387.45},0).wait(1).to({x:40.55,y:1464.05},0).wait(1).to({x:-77.2,y:1540.65},0).wait(1).to({x:-194.95,y:1617.25},0).wait(1).to({x:-312.7,y:1693.85},0).wait(1).to({x:-430.45,y:1770.5},0).wait(21));

	// Layer_5
	this.instance_8 = new lib.Symbol3();
	this.instance_8.setTransform(978,-701.5,1,1,0,0,0,1024,682.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1).to({x:976.7,y:-613.65},0).wait(1).to({x:975.4,y:-525.85},0).wait(1).to({x:974.05,y:-438.05},0).wait(1).to({x:972.75,y:-350.25},0).wait(1).to({x:971.45,y:-262.4},0).wait(1).to({x:970.1,y:-174.6},0).wait(1).to({x:968.8,y:-86.8},0).wait(1).to({x:967.5,y:1},0).wait(1).to({x:966.15,y:88.8},0).wait(1).to({x:964.85,y:176.65},0).wait(1).to({x:963.55,y:264.45},0).wait(1).to({x:962.2,y:352.25},0).wait(1).to({x:960.9,y:440.05},0).wait(1).to({x:959.6,y:527.85},0).wait(1).to({x:958.25,y:615.7},0).wait(1).to({x:956.95,y:703.45},0).wait(1).to({x:955.65,y:791.25},0).wait(1).to({x:954.3,y:879.05},0).wait(1).to({x:953,y:966.85},0).wait(1).to({x:951.7,y:1054.7},0).wait(1).to({x:950.35,y:1142.5},0).wait(1).to({x:949.05,y:1230.3},0).wait(1).to({x:947.75,y:1318.1},0).wait(1).to({x:946.4,y:1405.9},0).wait(1).to({x:945.1,y:1493.75},0).wait(1).to({x:943.8,y:1581.55},0).wait(1).to({x:942.45,y:1669.35},0).wait(1).to({x:941.15,y:1757.15},0).wait(1).to({x:939.8,y:1845},0).wait(21));

	// Layer_4
	this.instance_9 = new lib.Symbol2();
	this.instance_9.setTransform(2956,832,1,1,0,0,0,1024,627);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1).to({x:2818.75,y:831.95},0).wait(1).to({x:2681.5},0).wait(1).to({x:2544.25},0).wait(1).to({x:2407},0).wait(1).to({x:2269.75},0).wait(1).to({x:2132.55},0).wait(1).to({x:1995.3},0).wait(1).to({x:1858.05},0).wait(1).to({x:1720.8},0).wait(1).to({x:1583.55,y:831.9},0).wait(1).to({x:1446.3},0).wait(1).to({x:1309.1},0).wait(1).to({x:1171.85},0).wait(1).to({x:1034.6},0).wait(1).to({x:897.4},0).wait(1).to({x:760.15},0).wait(1).to({x:622.9},0).wait(1).to({x:485.7},0).wait(1).to({x:348.45},0).wait(1).to({x:211.2,y:831.85},0).wait(1).to({x:73.95},0).wait(1).to({x:-63.3},0).wait(1).to({x:-200.55},0).wait(1).to({x:-337.75},0).wait(1).to({x:-475},0).wait(1).to({x:-612.25},0).wait(1).to({x:-749.5},0).wait(1).to({x:-886.75},0).wait(1).to({x:-1024},0).wait(21));

	// Layer_1
	this.instance_10 = new lib.Symbol1();
	this.instance_10.setTransform(960,745,1,1,0,0,0,960,540);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1).to({x:893.8,y:744.95},0).wait(1).to({x:827.6},0).wait(1).to({x:761.4},0).wait(1).to({x:695.2},0).wait(1).to({x:629},0).wait(1).to({x:562.8},0).wait(1).to({x:496.6},0).wait(1).to({x:430.35},0).wait(1).to({x:364.15},0).wait(1).to({x:297.95,y:744.9},0).wait(1).to({x:231.75},0).wait(1).to({x:165.55},0).wait(1).to({x:99.35},0).wait(1).to({x:33.15},0).wait(1).to({x:-33.1},0).wait(1).to({x:-99.3},0).wait(1).to({x:-165.5},0).wait(1).to({x:-231.7},0).wait(1).to({x:-297.9},0).wait(1).to({x:-364.1,y:744.85},0).wait(1).to({x:-430.3},0).wait(1).to({x:-496.55},0).wait(1).to({x:-562.75},0).wait(1).to({x:-628.95},0).wait(1).to({x:-695.15},0).wait(1).to({x:-761.35},0).wait(1).to({x:-827.55},0).wait(1).to({x:-893.75},0).wait(1).to({x:-960},0).to({_off:true},1).wait(20));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-1143,-844,5123,3371.5);
// library properties:
lib.properties = {
	id: '1EBE453074A4484B98832AD22AF063C8',
	width: 1920,
	height: 1080,
	fps: 10,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/index_atlas_1.png?1778641725279", id:"index_atlas_1"},
		{src:"images/index_atlas_2.png?1778641725279", id:"index_atlas_2"},
		{src:"images/index_atlas_3.png?1778641725279", id:"index_atlas_3"},
		{src:"images/index_atlas_4.png?1778641725279", id:"index_atlas_4"},
		{src:"images/index_atlas_5.png?1778641725280", id:"index_atlas_5"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['1EBE453074A4484B98832AD22AF063C8'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/events/events.js
  var require_events = __commonJS({
    "node_modules/events/events.js"(exports, module) {
      "use strict";
      var R = typeof Reflect === "object" ? Reflect : null;
      var ReflectApply = R && typeof R.apply === "function" ? R.apply : function ReflectApply2(target, receiver, args) {
        return Function.prototype.apply.call(target, receiver, args);
      };
      var ReflectOwnKeys;
      if (R && typeof R.ownKeys === "function") {
        ReflectOwnKeys = R.ownKeys;
      } else if (Object.getOwnPropertySymbols) {
        ReflectOwnKeys = function ReflectOwnKeys2(target) {
          return Object.getOwnPropertyNames(target).concat(Object.getOwnPropertySymbols(target));
        };
      } else {
        ReflectOwnKeys = function ReflectOwnKeys2(target) {
          return Object.getOwnPropertyNames(target);
        };
      }
      function ProcessEmitWarning(warning) {
        if (console && console.warn) console.warn(warning);
      }
      var NumberIsNaN = Number.isNaN || function NumberIsNaN2(value) {
        return value !== value;
      };
      function EventEmitter2() {
        EventEmitter2.init.call(this);
      }
      module.exports = EventEmitter2;
      module.exports.once = once;
      EventEmitter2.EventEmitter = EventEmitter2;
      EventEmitter2.prototype._events = void 0;
      EventEmitter2.prototype._eventsCount = 0;
      EventEmitter2.prototype._maxListeners = void 0;
      var defaultMaxListeners = 10;
      function checkListener(listener) {
        if (typeof listener !== "function") {
          throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof listener);
        }
      }
      Object.defineProperty(EventEmitter2, "defaultMaxListeners", {
        enumerable: true,
        get: function() {
          return defaultMaxListeners;
        },
        set: function(arg) {
          if (typeof arg !== "number" || arg < 0 || NumberIsNaN(arg)) {
            throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + arg + ".");
          }
          defaultMaxListeners = arg;
        }
      });
      EventEmitter2.init = function() {
        if (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) {
          this._events = /* @__PURE__ */ Object.create(null);
          this._eventsCount = 0;
        }
        this._maxListeners = this._maxListeners || void 0;
      };
      EventEmitter2.prototype.setMaxListeners = function setMaxListeners(n) {
        if (typeof n !== "number" || n < 0 || NumberIsNaN(n)) {
          throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + n + ".");
        }
        this._maxListeners = n;
        return this;
      };
      function _getMaxListeners(that) {
        if (that._maxListeners === void 0)
          return EventEmitter2.defaultMaxListeners;
        return that._maxListeners;
      }
      EventEmitter2.prototype.getMaxListeners = function getMaxListeners() {
        return _getMaxListeners(this);
      };
      EventEmitter2.prototype.emit = function emit2(type) {
        var args = [];
        for (var i = 1; i < arguments.length; i++) args.push(arguments[i]);
        var doError = type === "error";
        var events = this._events;
        if (events !== void 0)
          doError = doError && events.error === void 0;
        else if (!doError)
          return false;
        if (doError) {
          var er;
          if (args.length > 0)
            er = args[0];
          if (er instanceof Error) {
            throw er;
          }
          var err = new Error("Unhandled error." + (er ? " (" + er.message + ")" : ""));
          err.context = er;
          throw err;
        }
        var handler = events[type];
        if (handler === void 0)
          return false;
        if (typeof handler === "function") {
          ReflectApply(handler, this, args);
        } else {
          var len = handler.length;
          var listeners = arrayClone(handler, len);
          for (var i = 0; i < len; ++i)
            ReflectApply(listeners[i], this, args);
        }
        return true;
      };
      function _addListener(target, type, listener, prepend) {
        var m;
        var events;
        var existing;
        checkListener(listener);
        events = target._events;
        if (events === void 0) {
          events = target._events = /* @__PURE__ */ Object.create(null);
          target._eventsCount = 0;
        } else {
          if (events.newListener !== void 0) {
            target.emit(
              "newListener",
              type,
              listener.listener ? listener.listener : listener
            );
            events = target._events;
          }
          existing = events[type];
        }
        if (existing === void 0) {
          existing = events[type] = listener;
          ++target._eventsCount;
        } else {
          if (typeof existing === "function") {
            existing = events[type] = prepend ? [listener, existing] : [existing, listener];
          } else if (prepend) {
            existing.unshift(listener);
          } else {
            existing.push(listener);
          }
          m = _getMaxListeners(target);
          if (m > 0 && existing.length > m && !existing.warned) {
            existing.warned = true;
            var w = new Error("Possible EventEmitter memory leak detected. " + existing.length + " " + String(type) + " listeners added. Use emitter.setMaxListeners() to increase limit");
            w.name = "MaxListenersExceededWarning";
            w.emitter = target;
            w.type = type;
            w.count = existing.length;
            ProcessEmitWarning(w);
          }
        }
        return target;
      }
      EventEmitter2.prototype.addListener = function addListener(type, listener) {
        return _addListener(this, type, listener, false);
      };
      EventEmitter2.prototype.on = EventEmitter2.prototype.addListener;
      EventEmitter2.prototype.prependListener = function prependListener(type, listener) {
        return _addListener(this, type, listener, true);
      };
      function onceWrapper() {
        if (!this.fired) {
          this.target.removeListener(this.type, this.wrapFn);
          this.fired = true;
          if (arguments.length === 0)
            return this.listener.call(this.target);
          return this.listener.apply(this.target, arguments);
        }
      }
      function _onceWrap(target, type, listener) {
        var state = { fired: false, wrapFn: void 0, target, type, listener };
        var wrapped = onceWrapper.bind(state);
        wrapped.listener = listener;
        state.wrapFn = wrapped;
        return wrapped;
      }
      EventEmitter2.prototype.once = function once2(type, listener) {
        checkListener(listener);
        this.on(type, _onceWrap(this, type, listener));
        return this;
      };
      EventEmitter2.prototype.prependOnceListener = function prependOnceListener(type, listener) {
        checkListener(listener);
        this.prependListener(type, _onceWrap(this, type, listener));
        return this;
      };
      EventEmitter2.prototype.removeListener = function removeListener(type, listener) {
        var list, events, position, i, originalListener;
        checkListener(listener);
        events = this._events;
        if (events === void 0)
          return this;
        list = events[type];
        if (list === void 0)
          return this;
        if (list === listener || list.listener === listener) {
          if (--this._eventsCount === 0)
            this._events = /* @__PURE__ */ Object.create(null);
          else {
            delete events[type];
            if (events.removeListener)
              this.emit("removeListener", type, list.listener || listener);
          }
        } else if (typeof list !== "function") {
          position = -1;
          for (i = list.length - 1; i >= 0; i--) {
            if (list[i] === listener || list[i].listener === listener) {
              originalListener = list[i].listener;
              position = i;
              break;
            }
          }
          if (position < 0)
            return this;
          if (position === 0)
            list.shift();
          else {
            spliceOne(list, position);
          }
          if (list.length === 1)
            events[type] = list[0];
          if (events.removeListener !== void 0)
            this.emit("removeListener", type, originalListener || listener);
        }
        return this;
      };
      EventEmitter2.prototype.off = EventEmitter2.prototype.removeListener;
      EventEmitter2.prototype.removeAllListeners = function removeAllListeners(type) {
        var listeners, events, i;
        events = this._events;
        if (events === void 0)
          return this;
        if (events.removeListener === void 0) {
          if (arguments.length === 0) {
            this._events = /* @__PURE__ */ Object.create(null);
            this._eventsCount = 0;
          } else if (events[type] !== void 0) {
            if (--this._eventsCount === 0)
              this._events = /* @__PURE__ */ Object.create(null);
            else
              delete events[type];
          }
          return this;
        }
        if (arguments.length === 0) {
          var keys = Object.keys(events);
          var key;
          for (i = 0; i < keys.length; ++i) {
            key = keys[i];
            if (key === "removeListener") continue;
            this.removeAllListeners(key);
          }
          this.removeAllListeners("removeListener");
          this._events = /* @__PURE__ */ Object.create(null);
          this._eventsCount = 0;
          return this;
        }
        listeners = events[type];
        if (typeof listeners === "function") {
          this.removeListener(type, listeners);
        } else if (listeners !== void 0) {
          for (i = listeners.length - 1; i >= 0; i--) {
            this.removeListener(type, listeners[i]);
          }
        }
        return this;
      };
      function _listeners(target, type, unwrap) {
        var events = target._events;
        if (events === void 0)
          return [];
        var evlistener = events[type];
        if (evlistener === void 0)
          return [];
        if (typeof evlistener === "function")
          return unwrap ? [evlistener.listener || evlistener] : [evlistener];
        return unwrap ? unwrapListeners(evlistener) : arrayClone(evlistener, evlistener.length);
      }
      EventEmitter2.prototype.listeners = function listeners(type) {
        return _listeners(this, type, true);
      };
      EventEmitter2.prototype.rawListeners = function rawListeners(type) {
        return _listeners(this, type, false);
      };
      EventEmitter2.listenerCount = function(emitter, type) {
        if (typeof emitter.listenerCount === "function") {
          return emitter.listenerCount(type);
        } else {
          return listenerCount.call(emitter, type);
        }
      };
      EventEmitter2.prototype.listenerCount = listenerCount;
      function listenerCount(type) {
        var events = this._events;
        if (events !== void 0) {
          var evlistener = events[type];
          if (typeof evlistener === "function") {
            return 1;
          } else if (evlistener !== void 0) {
            return evlistener.length;
          }
        }
        return 0;
      }
      EventEmitter2.prototype.eventNames = function eventNames() {
        return this._eventsCount > 0 ? ReflectOwnKeys(this._events) : [];
      };
      function arrayClone(arr, n) {
        var copy = new Array(n);
        for (var i = 0; i < n; ++i)
          copy[i] = arr[i];
        return copy;
      }
      function spliceOne(list, index) {
        for (; index + 1 < list.length; index++)
          list[index] = list[index + 1];
        list.pop();
      }
      function unwrapListeners(arr) {
        var ret = new Array(arr.length);
        for (var i = 0; i < ret.length; ++i) {
          ret[i] = arr[i].listener || arr[i];
        }
        return ret;
      }
      function once(emitter, name) {
        return new Promise(function(resolve, reject) {
          function errorListener(err) {
            emitter.removeListener(name, resolver);
            reject(err);
          }
          function resolver() {
            if (typeof emitter.removeListener === "function") {
              emitter.removeListener("error", errorListener);
            }
            resolve([].slice.call(arguments));
          }
          ;
          eventTargetAgnosticAddListener(emitter, name, resolver, { once: true });
          if (name !== "error") {
            addErrorHandlerIfEventEmitter(emitter, errorListener, { once: true });
          }
        });
      }
      function addErrorHandlerIfEventEmitter(emitter, handler, flags) {
        if (typeof emitter.on === "function") {
          eventTargetAgnosticAddListener(emitter, "error", handler, flags);
        }
      }
      function eventTargetAgnosticAddListener(emitter, name, listener, flags) {
        if (typeof emitter.on === "function") {
          if (flags.once) {
            emitter.once(name, listener);
          } else {
            emitter.on(name, listener);
          }
        } else if (typeof emitter.addEventListener === "function") {
          emitter.addEventListener(name, function wrapListener(arg) {
            if (flags.once) {
              emitter.removeEventListener(name, wrapListener);
            }
            listener(arg);
          });
        } else {
          throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof emitter);
        }
      }
    }
  });

  // node_modules/lodash/_listCacheClear.js
  var require_listCacheClear = __commonJS({
    "node_modules/lodash/_listCacheClear.js"(exports, module) {
      function listCacheClear() {
        this.__data__ = [];
        this.size = 0;
      }
      module.exports = listCacheClear;
    }
  });

  // node_modules/lodash/eq.js
  var require_eq = __commonJS({
    "node_modules/lodash/eq.js"(exports, module) {
      function eq(value, other) {
        return value === other || value !== value && other !== other;
      }
      module.exports = eq;
    }
  });

  // node_modules/lodash/_assocIndexOf.js
  var require_assocIndexOf = __commonJS({
    "node_modules/lodash/_assocIndexOf.js"(exports, module) {
      var eq = require_eq();
      function assocIndexOf(array, key) {
        var length = array.length;
        while (length--) {
          if (eq(array[length][0], key)) {
            return length;
          }
        }
        return -1;
      }
      module.exports = assocIndexOf;
    }
  });

  // node_modules/lodash/_listCacheDelete.js
  var require_listCacheDelete = __commonJS({
    "node_modules/lodash/_listCacheDelete.js"(exports, module) {
      var assocIndexOf = require_assocIndexOf();
      var arrayProto = Array.prototype;
      var splice = arrayProto.splice;
      function listCacheDelete(key) {
        var data = this.__data__, index = assocIndexOf(data, key);
        if (index < 0) {
          return false;
        }
        var lastIndex = data.length - 1;
        if (index == lastIndex) {
          data.pop();
        } else {
          splice.call(data, index, 1);
        }
        --this.size;
        return true;
      }
      module.exports = listCacheDelete;
    }
  });

  // node_modules/lodash/_listCacheGet.js
  var require_listCacheGet = __commonJS({
    "node_modules/lodash/_listCacheGet.js"(exports, module) {
      var assocIndexOf = require_assocIndexOf();
      function listCacheGet(key) {
        var data = this.__data__, index = assocIndexOf(data, key);
        return index < 0 ? void 0 : data[index][1];
      }
      module.exports = listCacheGet;
    }
  });

  // node_modules/lodash/_listCacheHas.js
  var require_listCacheHas = __commonJS({
    "node_modules/lodash/_listCacheHas.js"(exports, module) {
      var assocIndexOf = require_assocIndexOf();
      function listCacheHas(key) {
        return assocIndexOf(this.__data__, key) > -1;
      }
      module.exports = listCacheHas;
    }
  });

  // node_modules/lodash/_listCacheSet.js
  var require_listCacheSet = __commonJS({
    "node_modules/lodash/_listCacheSet.js"(exports, module) {
      var assocIndexOf = require_assocIndexOf();
      function listCacheSet(key, value) {
        var data = this.__data__, index = assocIndexOf(data, key);
        if (index < 0) {
          ++this.size;
          data.push([key, value]);
        } else {
          data[index][1] = value;
        }
        return this;
      }
      module.exports = listCacheSet;
    }
  });

  // node_modules/lodash/_ListCache.js
  var require_ListCache = __commonJS({
    "node_modules/lodash/_ListCache.js"(exports, module) {
      var listCacheClear = require_listCacheClear();
      var listCacheDelete = require_listCacheDelete();
      var listCacheGet = require_listCacheGet();
      var listCacheHas = require_listCacheHas();
      var listCacheSet = require_listCacheSet();
      function ListCache(entries) {
        var index = -1, length = entries == null ? 0 : entries.length;
        this.clear();
        while (++index < length) {
          var entry = entries[index];
          this.set(entry[0], entry[1]);
        }
      }
      ListCache.prototype.clear = listCacheClear;
      ListCache.prototype["delete"] = listCacheDelete;
      ListCache.prototype.get = listCacheGet;
      ListCache.prototype.has = listCacheHas;
      ListCache.prototype.set = listCacheSet;
      module.exports = ListCache;
    }
  });

  // node_modules/lodash/_stackClear.js
  var require_stackClear = __commonJS({
    "node_modules/lodash/_stackClear.js"(exports, module) {
      var ListCache = require_ListCache();
      function stackClear() {
        this.__data__ = new ListCache();
        this.size = 0;
      }
      module.exports = stackClear;
    }
  });

  // node_modules/lodash/_stackDelete.js
  var require_stackDelete = __commonJS({
    "node_modules/lodash/_stackDelete.js"(exports, module) {
      function stackDelete(key) {
        var data = this.__data__, result = data["delete"](key);
        this.size = data.size;
        return result;
      }
      module.exports = stackDelete;
    }
  });

  // node_modules/lodash/_stackGet.js
  var require_stackGet = __commonJS({
    "node_modules/lodash/_stackGet.js"(exports, module) {
      function stackGet(key) {
        return this.__data__.get(key);
      }
      module.exports = stackGet;
    }
  });

  // node_modules/lodash/_stackHas.js
  var require_stackHas = __commonJS({
    "node_modules/lodash/_stackHas.js"(exports, module) {
      function stackHas(key) {
        return this.__data__.has(key);
      }
      module.exports = stackHas;
    }
  });

  // node_modules/lodash/_freeGlobal.js
  var require_freeGlobal = __commonJS({
    "node_modules/lodash/_freeGlobal.js"(exports, module) {
      var freeGlobal = typeof global == "object" && global && global.Object === Object && global;
      module.exports = freeGlobal;
    }
  });

  // node_modules/lodash/_root.js
  var require_root = __commonJS({
    "node_modules/lodash/_root.js"(exports, module) {
      var freeGlobal = require_freeGlobal();
      var freeSelf = typeof self == "object" && self && self.Object === Object && self;
      var root = freeGlobal || freeSelf || Function("return this")();
      module.exports = root;
    }
  });

  // node_modules/lodash/_Symbol.js
  var require_Symbol = __commonJS({
    "node_modules/lodash/_Symbol.js"(exports, module) {
      var root = require_root();
      var Symbol2 = root.Symbol;
      module.exports = Symbol2;
    }
  });

  // node_modules/lodash/_getRawTag.js
  var require_getRawTag = __commonJS({
    "node_modules/lodash/_getRawTag.js"(exports, module) {
      var Symbol2 = require_Symbol();
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      var nativeObjectToString = objectProto.toString;
      var symToStringTag = Symbol2 ? Symbol2.toStringTag : void 0;
      function getRawTag(value) {
        var isOwn = hasOwnProperty.call(value, symToStringTag), tag = value[symToStringTag];
        try {
          value[symToStringTag] = void 0;
          var unmasked = true;
        } catch (e) {
        }
        var result = nativeObjectToString.call(value);
        if (unmasked) {
          if (isOwn) {
            value[symToStringTag] = tag;
          } else {
            delete value[symToStringTag];
          }
        }
        return result;
      }
      module.exports = getRawTag;
    }
  });

  // node_modules/lodash/_objectToString.js
  var require_objectToString = __commonJS({
    "node_modules/lodash/_objectToString.js"(exports, module) {
      var objectProto = Object.prototype;
      var nativeObjectToString = objectProto.toString;
      function objectToString(value) {
        return nativeObjectToString.call(value);
      }
      module.exports = objectToString;
    }
  });

  // node_modules/lodash/_baseGetTag.js
  var require_baseGetTag = __commonJS({
    "node_modules/lodash/_baseGetTag.js"(exports, module) {
      var Symbol2 = require_Symbol();
      var getRawTag = require_getRawTag();
      var objectToString = require_objectToString();
      var nullTag = "[object Null]";
      var undefinedTag = "[object Undefined]";
      var symToStringTag = Symbol2 ? Symbol2.toStringTag : void 0;
      function baseGetTag(value) {
        if (value == null) {
          return value === void 0 ? undefinedTag : nullTag;
        }
        return symToStringTag && symToStringTag in Object(value) ? getRawTag(value) : objectToString(value);
      }
      module.exports = baseGetTag;
    }
  });

  // node_modules/lodash/isObject.js
  var require_isObject = __commonJS({
    "node_modules/lodash/isObject.js"(exports, module) {
      function isObject2(value) {
        var type = typeof value;
        return value != null && (type == "object" || type == "function");
      }
      module.exports = isObject2;
    }
  });

  // node_modules/lodash/isFunction.js
  var require_isFunction = __commonJS({
    "node_modules/lodash/isFunction.js"(exports, module) {
      var baseGetTag = require_baseGetTag();
      var isObject2 = require_isObject();
      var asyncTag = "[object AsyncFunction]";
      var funcTag = "[object Function]";
      var genTag = "[object GeneratorFunction]";
      var proxyTag = "[object Proxy]";
      function isFunction(value) {
        if (!isObject2(value)) {
          return false;
        }
        var tag = baseGetTag(value);
        return tag == funcTag || tag == genTag || tag == asyncTag || tag == proxyTag;
      }
      module.exports = isFunction;
    }
  });

  // node_modules/lodash/_coreJsData.js
  var require_coreJsData = __commonJS({
    "node_modules/lodash/_coreJsData.js"(exports, module) {
      var root = require_root();
      var coreJsData = root["__core-js_shared__"];
      module.exports = coreJsData;
    }
  });

  // node_modules/lodash/_isMasked.js
  var require_isMasked = __commonJS({
    "node_modules/lodash/_isMasked.js"(exports, module) {
      var coreJsData = require_coreJsData();
      var maskSrcKey = (function() {
        var uid = /[^.]+$/.exec(coreJsData && coreJsData.keys && coreJsData.keys.IE_PROTO || "");
        return uid ? "Symbol(src)_1." + uid : "";
      })();
      function isMasked(func) {
        return !!maskSrcKey && maskSrcKey in func;
      }
      module.exports = isMasked;
    }
  });

  // node_modules/lodash/_toSource.js
  var require_toSource = __commonJS({
    "node_modules/lodash/_toSource.js"(exports, module) {
      var funcProto = Function.prototype;
      var funcToString = funcProto.toString;
      function toSource(func) {
        if (func != null) {
          try {
            return funcToString.call(func);
          } catch (e) {
          }
          try {
            return func + "";
          } catch (e) {
          }
        }
        return "";
      }
      module.exports = toSource;
    }
  });

  // node_modules/lodash/_baseIsNative.js
  var require_baseIsNative = __commonJS({
    "node_modules/lodash/_baseIsNative.js"(exports, module) {
      var isFunction = require_isFunction();
      var isMasked = require_isMasked();
      var isObject2 = require_isObject();
      var toSource = require_toSource();
      var reRegExpChar = /[\\^$.*+?()[\]{}|]/g;
      var reIsHostCtor = /^\[object .+?Constructor\]$/;
      var funcProto = Function.prototype;
      var objectProto = Object.prototype;
      var funcToString = funcProto.toString;
      var hasOwnProperty = objectProto.hasOwnProperty;
      var reIsNative = RegExp(
        "^" + funcToString.call(hasOwnProperty).replace(reRegExpChar, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
      );
      function baseIsNative(value) {
        if (!isObject2(value) || isMasked(value)) {
          return false;
        }
        var pattern = isFunction(value) ? reIsNative : reIsHostCtor;
        return pattern.test(toSource(value));
      }
      module.exports = baseIsNative;
    }
  });

  // node_modules/lodash/_getValue.js
  var require_getValue = __commonJS({
    "node_modules/lodash/_getValue.js"(exports, module) {
      function getValue(object, key) {
        return object == null ? void 0 : object[key];
      }
      module.exports = getValue;
    }
  });

  // node_modules/lodash/_getNative.js
  var require_getNative = __commonJS({
    "node_modules/lodash/_getNative.js"(exports, module) {
      var baseIsNative = require_baseIsNative();
      var getValue = require_getValue();
      function getNative(object, key) {
        var value = getValue(object, key);
        return baseIsNative(value) ? value : void 0;
      }
      module.exports = getNative;
    }
  });

  // node_modules/lodash/_Map.js
  var require_Map = __commonJS({
    "node_modules/lodash/_Map.js"(exports, module) {
      var getNative = require_getNative();
      var root = require_root();
      var Map2 = getNative(root, "Map");
      module.exports = Map2;
    }
  });

  // node_modules/lodash/_nativeCreate.js
  var require_nativeCreate = __commonJS({
    "node_modules/lodash/_nativeCreate.js"(exports, module) {
      var getNative = require_getNative();
      var nativeCreate = getNative(Object, "create");
      module.exports = nativeCreate;
    }
  });

  // node_modules/lodash/_hashClear.js
  var require_hashClear = __commonJS({
    "node_modules/lodash/_hashClear.js"(exports, module) {
      var nativeCreate = require_nativeCreate();
      function hashClear() {
        this.__data__ = nativeCreate ? nativeCreate(null) : {};
        this.size = 0;
      }
      module.exports = hashClear;
    }
  });

  // node_modules/lodash/_hashDelete.js
  var require_hashDelete = __commonJS({
    "node_modules/lodash/_hashDelete.js"(exports, module) {
      function hashDelete(key) {
        var result = this.has(key) && delete this.__data__[key];
        this.size -= result ? 1 : 0;
        return result;
      }
      module.exports = hashDelete;
    }
  });

  // node_modules/lodash/_hashGet.js
  var require_hashGet = __commonJS({
    "node_modules/lodash/_hashGet.js"(exports, module) {
      var nativeCreate = require_nativeCreate();
      var HASH_UNDEFINED = "__lodash_hash_undefined__";
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      function hashGet(key) {
        var data = this.__data__;
        if (nativeCreate) {
          var result = data[key];
          return result === HASH_UNDEFINED ? void 0 : result;
        }
        return hasOwnProperty.call(data, key) ? data[key] : void 0;
      }
      module.exports = hashGet;
    }
  });

  // node_modules/lodash/_hashHas.js
  var require_hashHas = __commonJS({
    "node_modules/lodash/_hashHas.js"(exports, module) {
      var nativeCreate = require_nativeCreate();
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      function hashHas(key) {
        var data = this.__data__;
        return nativeCreate ? data[key] !== void 0 : hasOwnProperty.call(data, key);
      }
      module.exports = hashHas;
    }
  });

  // node_modules/lodash/_hashSet.js
  var require_hashSet = __commonJS({
    "node_modules/lodash/_hashSet.js"(exports, module) {
      var nativeCreate = require_nativeCreate();
      var HASH_UNDEFINED = "__lodash_hash_undefined__";
      function hashSet(key, value) {
        var data = this.__data__;
        this.size += this.has(key) ? 0 : 1;
        data[key] = nativeCreate && value === void 0 ? HASH_UNDEFINED : value;
        return this;
      }
      module.exports = hashSet;
    }
  });

  // node_modules/lodash/_Hash.js
  var require_Hash = __commonJS({
    "node_modules/lodash/_Hash.js"(exports, module) {
      var hashClear = require_hashClear();
      var hashDelete = require_hashDelete();
      var hashGet = require_hashGet();
      var hashHas = require_hashHas();
      var hashSet = require_hashSet();
      function Hash(entries) {
        var index = -1, length = entries == null ? 0 : entries.length;
        this.clear();
        while (++index < length) {
          var entry = entries[index];
          this.set(entry[0], entry[1]);
        }
      }
      Hash.prototype.clear = hashClear;
      Hash.prototype["delete"] = hashDelete;
      Hash.prototype.get = hashGet;
      Hash.prototype.has = hashHas;
      Hash.prototype.set = hashSet;
      module.exports = Hash;
    }
  });

  // node_modules/lodash/_mapCacheClear.js
  var require_mapCacheClear = __commonJS({
    "node_modules/lodash/_mapCacheClear.js"(exports, module) {
      var Hash = require_Hash();
      var ListCache = require_ListCache();
      var Map2 = require_Map();
      function mapCacheClear() {
        this.size = 0;
        this.__data__ = {
          "hash": new Hash(),
          "map": new (Map2 || ListCache)(),
          "string": new Hash()
        };
      }
      module.exports = mapCacheClear;
    }
  });

  // node_modules/lodash/_isKeyable.js
  var require_isKeyable = __commonJS({
    "node_modules/lodash/_isKeyable.js"(exports, module) {
      function isKeyable(value) {
        var type = typeof value;
        return type == "string" || type == "number" || type == "symbol" || type == "boolean" ? value !== "__proto__" : value === null;
      }
      module.exports = isKeyable;
    }
  });

  // node_modules/lodash/_getMapData.js
  var require_getMapData = __commonJS({
    "node_modules/lodash/_getMapData.js"(exports, module) {
      var isKeyable = require_isKeyable();
      function getMapData(map, key) {
        var data = map.__data__;
        return isKeyable(key) ? data[typeof key == "string" ? "string" : "hash"] : data.map;
      }
      module.exports = getMapData;
    }
  });

  // node_modules/lodash/_mapCacheDelete.js
  var require_mapCacheDelete = __commonJS({
    "node_modules/lodash/_mapCacheDelete.js"(exports, module) {
      var getMapData = require_getMapData();
      function mapCacheDelete(key) {
        var result = getMapData(this, key)["delete"](key);
        this.size -= result ? 1 : 0;
        return result;
      }
      module.exports = mapCacheDelete;
    }
  });

  // node_modules/lodash/_mapCacheGet.js
  var require_mapCacheGet = __commonJS({
    "node_modules/lodash/_mapCacheGet.js"(exports, module) {
      var getMapData = require_getMapData();
      function mapCacheGet(key) {
        return getMapData(this, key).get(key);
      }
      module.exports = mapCacheGet;
    }
  });

  // node_modules/lodash/_mapCacheHas.js
  var require_mapCacheHas = __commonJS({
    "node_modules/lodash/_mapCacheHas.js"(exports, module) {
      var getMapData = require_getMapData();
      function mapCacheHas(key) {
        return getMapData(this, key).has(key);
      }
      module.exports = mapCacheHas;
    }
  });

  // node_modules/lodash/_mapCacheSet.js
  var require_mapCacheSet = __commonJS({
    "node_modules/lodash/_mapCacheSet.js"(exports, module) {
      var getMapData = require_getMapData();
      function mapCacheSet(key, value) {
        var data = getMapData(this, key), size = data.size;
        data.set(key, value);
        this.size += data.size == size ? 0 : 1;
        return this;
      }
      module.exports = mapCacheSet;
    }
  });

  // node_modules/lodash/_MapCache.js
  var require_MapCache = __commonJS({
    "node_modules/lodash/_MapCache.js"(exports, module) {
      var mapCacheClear = require_mapCacheClear();
      var mapCacheDelete = require_mapCacheDelete();
      var mapCacheGet = require_mapCacheGet();
      var mapCacheHas = require_mapCacheHas();
      var mapCacheSet = require_mapCacheSet();
      function MapCache(entries) {
        var index = -1, length = entries == null ? 0 : entries.length;
        this.clear();
        while (++index < length) {
          var entry = entries[index];
          this.set(entry[0], entry[1]);
        }
      }
      MapCache.prototype.clear = mapCacheClear;
      MapCache.prototype["delete"] = mapCacheDelete;
      MapCache.prototype.get = mapCacheGet;
      MapCache.prototype.has = mapCacheHas;
      MapCache.prototype.set = mapCacheSet;
      module.exports = MapCache;
    }
  });

  // node_modules/lodash/_stackSet.js
  var require_stackSet = __commonJS({
    "node_modules/lodash/_stackSet.js"(exports, module) {
      var ListCache = require_ListCache();
      var Map2 = require_Map();
      var MapCache = require_MapCache();
      var LARGE_ARRAY_SIZE = 200;
      function stackSet(key, value) {
        var data = this.__data__;
        if (data instanceof ListCache) {
          var pairs = data.__data__;
          if (!Map2 || pairs.length < LARGE_ARRAY_SIZE - 1) {
            pairs.push([key, value]);
            this.size = ++data.size;
            return this;
          }
          data = this.__data__ = new MapCache(pairs);
        }
        data.set(key, value);
        this.size = data.size;
        return this;
      }
      module.exports = stackSet;
    }
  });

  // node_modules/lodash/_Stack.js
  var require_Stack = __commonJS({
    "node_modules/lodash/_Stack.js"(exports, module) {
      var ListCache = require_ListCache();
      var stackClear = require_stackClear();
      var stackDelete = require_stackDelete();
      var stackGet = require_stackGet();
      var stackHas = require_stackHas();
      var stackSet = require_stackSet();
      function Stack(entries) {
        var data = this.__data__ = new ListCache(entries);
        this.size = data.size;
      }
      Stack.prototype.clear = stackClear;
      Stack.prototype["delete"] = stackDelete;
      Stack.prototype.get = stackGet;
      Stack.prototype.has = stackHas;
      Stack.prototype.set = stackSet;
      module.exports = Stack;
    }
  });

  // node_modules/lodash/_arrayEach.js
  var require_arrayEach = __commonJS({
    "node_modules/lodash/_arrayEach.js"(exports, module) {
      function arrayEach(array, iteratee) {
        var index = -1, length = array == null ? 0 : array.length;
        while (++index < length) {
          if (iteratee(array[index], index, array) === false) {
            break;
          }
        }
        return array;
      }
      module.exports = arrayEach;
    }
  });

  // node_modules/lodash/_defineProperty.js
  var require_defineProperty = __commonJS({
    "node_modules/lodash/_defineProperty.js"(exports, module) {
      var getNative = require_getNative();
      var defineProperty = (function() {
        try {
          var func = getNative(Object, "defineProperty");
          func({}, "", {});
          return func;
        } catch (e) {
        }
      })();
      module.exports = defineProperty;
    }
  });

  // node_modules/lodash/_baseAssignValue.js
  var require_baseAssignValue = __commonJS({
    "node_modules/lodash/_baseAssignValue.js"(exports, module) {
      var defineProperty = require_defineProperty();
      function baseAssignValue(object, key, value) {
        if (key == "__proto__" && defineProperty) {
          defineProperty(object, key, {
            "configurable": true,
            "enumerable": true,
            "value": value,
            "writable": true
          });
        } else {
          object[key] = value;
        }
      }
      module.exports = baseAssignValue;
    }
  });

  // node_modules/lodash/_assignValue.js
  var require_assignValue = __commonJS({
    "node_modules/lodash/_assignValue.js"(exports, module) {
      var baseAssignValue = require_baseAssignValue();
      var eq = require_eq();
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      function assignValue(object, key, value) {
        var objValue = object[key];
        if (!(hasOwnProperty.call(object, key) && eq(objValue, value)) || value === void 0 && !(key in object)) {
          baseAssignValue(object, key, value);
        }
      }
      module.exports = assignValue;
    }
  });

  // node_modules/lodash/_copyObject.js
  var require_copyObject = __commonJS({
    "node_modules/lodash/_copyObject.js"(exports, module) {
      var assignValue = require_assignValue();
      var baseAssignValue = require_baseAssignValue();
      function copyObject(source, props, object, customizer) {
        var isNew = !object;
        object || (object = {});
        var index = -1, length = props.length;
        while (++index < length) {
          var key = props[index];
          var newValue = customizer ? customizer(object[key], source[key], key, object, source) : void 0;
          if (newValue === void 0) {
            newValue = source[key];
          }
          if (isNew) {
            baseAssignValue(object, key, newValue);
          } else {
            assignValue(object, key, newValue);
          }
        }
        return object;
      }
      module.exports = copyObject;
    }
  });

  // node_modules/lodash/_baseTimes.js
  var require_baseTimes = __commonJS({
    "node_modules/lodash/_baseTimes.js"(exports, module) {
      function baseTimes(n, iteratee) {
        var index = -1, result = Array(n);
        while (++index < n) {
          result[index] = iteratee(index);
        }
        return result;
      }
      module.exports = baseTimes;
    }
  });

  // node_modules/lodash/isObjectLike.js
  var require_isObjectLike = __commonJS({
    "node_modules/lodash/isObjectLike.js"(exports, module) {
      function isObjectLike(value) {
        return value != null && typeof value == "object";
      }
      module.exports = isObjectLike;
    }
  });

  // node_modules/lodash/_baseIsArguments.js
  var require_baseIsArguments = __commonJS({
    "node_modules/lodash/_baseIsArguments.js"(exports, module) {
      var baseGetTag = require_baseGetTag();
      var isObjectLike = require_isObjectLike();
      var argsTag = "[object Arguments]";
      function baseIsArguments(value) {
        return isObjectLike(value) && baseGetTag(value) == argsTag;
      }
      module.exports = baseIsArguments;
    }
  });

  // node_modules/lodash/isArguments.js
  var require_isArguments = __commonJS({
    "node_modules/lodash/isArguments.js"(exports, module) {
      var baseIsArguments = require_baseIsArguments();
      var isObjectLike = require_isObjectLike();
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      var propertyIsEnumerable = objectProto.propertyIsEnumerable;
      var isArguments = baseIsArguments(/* @__PURE__ */ (function() {
        return arguments;
      })()) ? baseIsArguments : function(value) {
        return isObjectLike(value) && hasOwnProperty.call(value, "callee") && !propertyIsEnumerable.call(value, "callee");
      };
      module.exports = isArguments;
    }
  });

  // node_modules/lodash/isArray.js
  var require_isArray = __commonJS({
    "node_modules/lodash/isArray.js"(exports, module) {
      var isArray = Array.isArray;
      module.exports = isArray;
    }
  });

  // node_modules/lodash/stubFalse.js
  var require_stubFalse = __commonJS({
    "node_modules/lodash/stubFalse.js"(exports, module) {
      function stubFalse() {
        return false;
      }
      module.exports = stubFalse;
    }
  });

  // node_modules/lodash/isBuffer.js
  var require_isBuffer = __commonJS({
    "node_modules/lodash/isBuffer.js"(exports, module) {
      var root = require_root();
      var stubFalse = require_stubFalse();
      var freeExports = typeof exports == "object" && exports && !exports.nodeType && exports;
      var freeModule = freeExports && typeof module == "object" && module && !module.nodeType && module;
      var moduleExports = freeModule && freeModule.exports === freeExports;
      var Buffer2 = moduleExports ? root.Buffer : void 0;
      var nativeIsBuffer = Buffer2 ? Buffer2.isBuffer : void 0;
      var isBuffer = nativeIsBuffer || stubFalse;
      module.exports = isBuffer;
    }
  });

  // node_modules/lodash/_isIndex.js
  var require_isIndex = __commonJS({
    "node_modules/lodash/_isIndex.js"(exports, module) {
      var MAX_SAFE_INTEGER = 9007199254740991;
      var reIsUint = /^(?:0|[1-9]\d*)$/;
      function isIndex(value, length) {
        var type = typeof value;
        length = length == null ? MAX_SAFE_INTEGER : length;
        return !!length && (type == "number" || type != "symbol" && reIsUint.test(value)) && (value > -1 && value % 1 == 0 && value < length);
      }
      module.exports = isIndex;
    }
  });

  // node_modules/lodash/isLength.js
  var require_isLength = __commonJS({
    "node_modules/lodash/isLength.js"(exports, module) {
      var MAX_SAFE_INTEGER = 9007199254740991;
      function isLength(value) {
        return typeof value == "number" && value > -1 && value % 1 == 0 && value <= MAX_SAFE_INTEGER;
      }
      module.exports = isLength;
    }
  });

  // node_modules/lodash/_baseIsTypedArray.js
  var require_baseIsTypedArray = __commonJS({
    "node_modules/lodash/_baseIsTypedArray.js"(exports, module) {
      var baseGetTag = require_baseGetTag();
      var isLength = require_isLength();
      var isObjectLike = require_isObjectLike();
      var argsTag = "[object Arguments]";
      var arrayTag = "[object Array]";
      var boolTag = "[object Boolean]";
      var dateTag = "[object Date]";
      var errorTag = "[object Error]";
      var funcTag = "[object Function]";
      var mapTag = "[object Map]";
      var numberTag = "[object Number]";
      var objectTag = "[object Object]";
      var regexpTag = "[object RegExp]";
      var setTag = "[object Set]";
      var stringTag = "[object String]";
      var weakMapTag = "[object WeakMap]";
      var arrayBufferTag = "[object ArrayBuffer]";
      var dataViewTag = "[object DataView]";
      var float32Tag = "[object Float32Array]";
      var float64Tag = "[object Float64Array]";
      var int8Tag = "[object Int8Array]";
      var int16Tag = "[object Int16Array]";
      var int32Tag = "[object Int32Array]";
      var uint8Tag = "[object Uint8Array]";
      var uint8ClampedTag = "[object Uint8ClampedArray]";
      var uint16Tag = "[object Uint16Array]";
      var uint32Tag = "[object Uint32Array]";
      var typedArrayTags = {};
      typedArrayTags[float32Tag] = typedArrayTags[float64Tag] = typedArrayTags[int8Tag] = typedArrayTags[int16Tag] = typedArrayTags[int32Tag] = typedArrayTags[uint8Tag] = typedArrayTags[uint8ClampedTag] = typedArrayTags[uint16Tag] = typedArrayTags[uint32Tag] = true;
      typedArrayTags[argsTag] = typedArrayTags[arrayTag] = typedArrayTags[arrayBufferTag] = typedArrayTags[boolTag] = typedArrayTags[dataViewTag] = typedArrayTags[dateTag] = typedArrayTags[errorTag] = typedArrayTags[funcTag] = typedArrayTags[mapTag] = typedArrayTags[numberTag] = typedArrayTags[objectTag] = typedArrayTags[regexpTag] = typedArrayTags[setTag] = typedArrayTags[stringTag] = typedArrayTags[weakMapTag] = false;
      function baseIsTypedArray(value) {
        return isObjectLike(value) && isLength(value.length) && !!typedArrayTags[baseGetTag(value)];
      }
      module.exports = baseIsTypedArray;
    }
  });

  // node_modules/lodash/_baseUnary.js
  var require_baseUnary = __commonJS({
    "node_modules/lodash/_baseUnary.js"(exports, module) {
      function baseUnary(func) {
        return function(value) {
          return func(value);
        };
      }
      module.exports = baseUnary;
    }
  });

  // node_modules/lodash/_nodeUtil.js
  var require_nodeUtil = __commonJS({
    "node_modules/lodash/_nodeUtil.js"(exports, module) {
      var freeGlobal = require_freeGlobal();
      var freeExports = typeof exports == "object" && exports && !exports.nodeType && exports;
      var freeModule = freeExports && typeof module == "object" && module && !module.nodeType && module;
      var moduleExports = freeModule && freeModule.exports === freeExports;
      var freeProcess = moduleExports && freeGlobal.process;
      var nodeUtil = (function() {
        try {
          var types = freeModule && freeModule.require && freeModule.require("util").types;
          if (types) {
            return types;
          }
          return freeProcess && freeProcess.binding && freeProcess.binding("util");
        } catch (e) {
        }
      })();
      module.exports = nodeUtil;
    }
  });

  // node_modules/lodash/isTypedArray.js
  var require_isTypedArray = __commonJS({
    "node_modules/lodash/isTypedArray.js"(exports, module) {
      var baseIsTypedArray = require_baseIsTypedArray();
      var baseUnary = require_baseUnary();
      var nodeUtil = require_nodeUtil();
      var nodeIsTypedArray = nodeUtil && nodeUtil.isTypedArray;
      var isTypedArray = nodeIsTypedArray ? baseUnary(nodeIsTypedArray) : baseIsTypedArray;
      module.exports = isTypedArray;
    }
  });

  // node_modules/lodash/_arrayLikeKeys.js
  var require_arrayLikeKeys = __commonJS({
    "node_modules/lodash/_arrayLikeKeys.js"(exports, module) {
      var baseTimes = require_baseTimes();
      var isArguments = require_isArguments();
      var isArray = require_isArray();
      var isBuffer = require_isBuffer();
      var isIndex = require_isIndex();
      var isTypedArray = require_isTypedArray();
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      function arrayLikeKeys(value, inherited) {
        var isArr = isArray(value), isArg = !isArr && isArguments(value), isBuff = !isArr && !isArg && isBuffer(value), isType = !isArr && !isArg && !isBuff && isTypedArray(value), skipIndexes = isArr || isArg || isBuff || isType, result = skipIndexes ? baseTimes(value.length, String) : [], length = result.length;
        for (var key in value) {
          if ((inherited || hasOwnProperty.call(value, key)) && !(skipIndexes && // Safari 9 has enumerable `arguments.length` in strict mode.
          (key == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
          isBuff && (key == "offset" || key == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
          isType && (key == "buffer" || key == "byteLength" || key == "byteOffset") || // Skip index properties.
          isIndex(key, length)))) {
            result.push(key);
          }
        }
        return result;
      }
      module.exports = arrayLikeKeys;
    }
  });

  // node_modules/lodash/_isPrototype.js
  var require_isPrototype = __commonJS({
    "node_modules/lodash/_isPrototype.js"(exports, module) {
      var objectProto = Object.prototype;
      function isPrototype(value) {
        var Ctor = value && value.constructor, proto = typeof Ctor == "function" && Ctor.prototype || objectProto;
        return value === proto;
      }
      module.exports = isPrototype;
    }
  });

  // node_modules/lodash/_overArg.js
  var require_overArg = __commonJS({
    "node_modules/lodash/_overArg.js"(exports, module) {
      function overArg(func, transform) {
        return function(arg) {
          return func(transform(arg));
        };
      }
      module.exports = overArg;
    }
  });

  // node_modules/lodash/_nativeKeys.js
  var require_nativeKeys = __commonJS({
    "node_modules/lodash/_nativeKeys.js"(exports, module) {
      var overArg = require_overArg();
      var nativeKeys = overArg(Object.keys, Object);
      module.exports = nativeKeys;
    }
  });

  // node_modules/lodash/_baseKeys.js
  var require_baseKeys = __commonJS({
    "node_modules/lodash/_baseKeys.js"(exports, module) {
      var isPrototype = require_isPrototype();
      var nativeKeys = require_nativeKeys();
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      function baseKeys(object) {
        if (!isPrototype(object)) {
          return nativeKeys(object);
        }
        var result = [];
        for (var key in Object(object)) {
          if (hasOwnProperty.call(object, key) && key != "constructor") {
            result.push(key);
          }
        }
        return result;
      }
      module.exports = baseKeys;
    }
  });

  // node_modules/lodash/isArrayLike.js
  var require_isArrayLike = __commonJS({
    "node_modules/lodash/isArrayLike.js"(exports, module) {
      var isFunction = require_isFunction();
      var isLength = require_isLength();
      function isArrayLike(value) {
        return value != null && isLength(value.length) && !isFunction(value);
      }
      module.exports = isArrayLike;
    }
  });

  // node_modules/lodash/keys.js
  var require_keys = __commonJS({
    "node_modules/lodash/keys.js"(exports, module) {
      var arrayLikeKeys = require_arrayLikeKeys();
      var baseKeys = require_baseKeys();
      var isArrayLike = require_isArrayLike();
      function keys(object) {
        return isArrayLike(object) ? arrayLikeKeys(object) : baseKeys(object);
      }
      module.exports = keys;
    }
  });

  // node_modules/lodash/_baseAssign.js
  var require_baseAssign = __commonJS({
    "node_modules/lodash/_baseAssign.js"(exports, module) {
      var copyObject = require_copyObject();
      var keys = require_keys();
      function baseAssign(object, source) {
        return object && copyObject(source, keys(source), object);
      }
      module.exports = baseAssign;
    }
  });

  // node_modules/lodash/_nativeKeysIn.js
  var require_nativeKeysIn = __commonJS({
    "node_modules/lodash/_nativeKeysIn.js"(exports, module) {
      function nativeKeysIn(object) {
        var result = [];
        if (object != null) {
          for (var key in Object(object)) {
            result.push(key);
          }
        }
        return result;
      }
      module.exports = nativeKeysIn;
    }
  });

  // node_modules/lodash/_baseKeysIn.js
  var require_baseKeysIn = __commonJS({
    "node_modules/lodash/_baseKeysIn.js"(exports, module) {
      var isObject2 = require_isObject();
      var isPrototype = require_isPrototype();
      var nativeKeysIn = require_nativeKeysIn();
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      function baseKeysIn(object) {
        if (!isObject2(object)) {
          return nativeKeysIn(object);
        }
        var isProto = isPrototype(object), result = [];
        for (var key in object) {
          if (!(key == "constructor" && (isProto || !hasOwnProperty.call(object, key)))) {
            result.push(key);
          }
        }
        return result;
      }
      module.exports = baseKeysIn;
    }
  });

  // node_modules/lodash/keysIn.js
  var require_keysIn = __commonJS({
    "node_modules/lodash/keysIn.js"(exports, module) {
      var arrayLikeKeys = require_arrayLikeKeys();
      var baseKeysIn = require_baseKeysIn();
      var isArrayLike = require_isArrayLike();
      function keysIn(object) {
        return isArrayLike(object) ? arrayLikeKeys(object, true) : baseKeysIn(object);
      }
      module.exports = keysIn;
    }
  });

  // node_modules/lodash/_baseAssignIn.js
  var require_baseAssignIn = __commonJS({
    "node_modules/lodash/_baseAssignIn.js"(exports, module) {
      var copyObject = require_copyObject();
      var keysIn = require_keysIn();
      function baseAssignIn(object, source) {
        return object && copyObject(source, keysIn(source), object);
      }
      module.exports = baseAssignIn;
    }
  });

  // node_modules/lodash/_cloneBuffer.js
  var require_cloneBuffer = __commonJS({
    "node_modules/lodash/_cloneBuffer.js"(exports, module) {
      var root = require_root();
      var freeExports = typeof exports == "object" && exports && !exports.nodeType && exports;
      var freeModule = freeExports && typeof module == "object" && module && !module.nodeType && module;
      var moduleExports = freeModule && freeModule.exports === freeExports;
      var Buffer2 = moduleExports ? root.Buffer : void 0;
      var allocUnsafe = Buffer2 ? Buffer2.allocUnsafe : void 0;
      function cloneBuffer(buffer, isDeep) {
        if (isDeep) {
          return buffer.slice();
        }
        var length = buffer.length, result = allocUnsafe ? allocUnsafe(length) : new buffer.constructor(length);
        buffer.copy(result);
        return result;
      }
      module.exports = cloneBuffer;
    }
  });

  // node_modules/lodash/_copyArray.js
  var require_copyArray = __commonJS({
    "node_modules/lodash/_copyArray.js"(exports, module) {
      function copyArray(source, array) {
        var index = -1, length = source.length;
        array || (array = Array(length));
        while (++index < length) {
          array[index] = source[index];
        }
        return array;
      }
      module.exports = copyArray;
    }
  });

  // node_modules/lodash/_arrayFilter.js
  var require_arrayFilter = __commonJS({
    "node_modules/lodash/_arrayFilter.js"(exports, module) {
      function arrayFilter(array, predicate) {
        var index = -1, length = array == null ? 0 : array.length, resIndex = 0, result = [];
        while (++index < length) {
          var value = array[index];
          if (predicate(value, index, array)) {
            result[resIndex++] = value;
          }
        }
        return result;
      }
      module.exports = arrayFilter;
    }
  });

  // node_modules/lodash/stubArray.js
  var require_stubArray = __commonJS({
    "node_modules/lodash/stubArray.js"(exports, module) {
      function stubArray() {
        return [];
      }
      module.exports = stubArray;
    }
  });

  // node_modules/lodash/_getSymbols.js
  var require_getSymbols = __commonJS({
    "node_modules/lodash/_getSymbols.js"(exports, module) {
      var arrayFilter = require_arrayFilter();
      var stubArray = require_stubArray();
      var objectProto = Object.prototype;
      var propertyIsEnumerable = objectProto.propertyIsEnumerable;
      var nativeGetSymbols = Object.getOwnPropertySymbols;
      var getSymbols = !nativeGetSymbols ? stubArray : function(object) {
        if (object == null) {
          return [];
        }
        object = Object(object);
        return arrayFilter(nativeGetSymbols(object), function(symbol) {
          return propertyIsEnumerable.call(object, symbol);
        });
      };
      module.exports = getSymbols;
    }
  });

  // node_modules/lodash/_copySymbols.js
  var require_copySymbols = __commonJS({
    "node_modules/lodash/_copySymbols.js"(exports, module) {
      var copyObject = require_copyObject();
      var getSymbols = require_getSymbols();
      function copySymbols(source, object) {
        return copyObject(source, getSymbols(source), object);
      }
      module.exports = copySymbols;
    }
  });

  // node_modules/lodash/_arrayPush.js
  var require_arrayPush = __commonJS({
    "node_modules/lodash/_arrayPush.js"(exports, module) {
      function arrayPush(array, values) {
        var index = -1, length = values.length, offset = array.length;
        while (++index < length) {
          array[offset + index] = values[index];
        }
        return array;
      }
      module.exports = arrayPush;
    }
  });

  // node_modules/lodash/_getPrototype.js
  var require_getPrototype = __commonJS({
    "node_modules/lodash/_getPrototype.js"(exports, module) {
      var overArg = require_overArg();
      var getPrototype = overArg(Object.getPrototypeOf, Object);
      module.exports = getPrototype;
    }
  });

  // node_modules/lodash/_getSymbolsIn.js
  var require_getSymbolsIn = __commonJS({
    "node_modules/lodash/_getSymbolsIn.js"(exports, module) {
      var arrayPush = require_arrayPush();
      var getPrototype = require_getPrototype();
      var getSymbols = require_getSymbols();
      var stubArray = require_stubArray();
      var nativeGetSymbols = Object.getOwnPropertySymbols;
      var getSymbolsIn = !nativeGetSymbols ? stubArray : function(object) {
        var result = [];
        while (object) {
          arrayPush(result, getSymbols(object));
          object = getPrototype(object);
        }
        return result;
      };
      module.exports = getSymbolsIn;
    }
  });

  // node_modules/lodash/_copySymbolsIn.js
  var require_copySymbolsIn = __commonJS({
    "node_modules/lodash/_copySymbolsIn.js"(exports, module) {
      var copyObject = require_copyObject();
      var getSymbolsIn = require_getSymbolsIn();
      function copySymbolsIn(source, object) {
        return copyObject(source, getSymbolsIn(source), object);
      }
      module.exports = copySymbolsIn;
    }
  });

  // node_modules/lodash/_baseGetAllKeys.js
  var require_baseGetAllKeys = __commonJS({
    "node_modules/lodash/_baseGetAllKeys.js"(exports, module) {
      var arrayPush = require_arrayPush();
      var isArray = require_isArray();
      function baseGetAllKeys(object, keysFunc, symbolsFunc) {
        var result = keysFunc(object);
        return isArray(object) ? result : arrayPush(result, symbolsFunc(object));
      }
      module.exports = baseGetAllKeys;
    }
  });

  // node_modules/lodash/_getAllKeys.js
  var require_getAllKeys = __commonJS({
    "node_modules/lodash/_getAllKeys.js"(exports, module) {
      var baseGetAllKeys = require_baseGetAllKeys();
      var getSymbols = require_getSymbols();
      var keys = require_keys();
      function getAllKeys(object) {
        return baseGetAllKeys(object, keys, getSymbols);
      }
      module.exports = getAllKeys;
    }
  });

  // node_modules/lodash/_getAllKeysIn.js
  var require_getAllKeysIn = __commonJS({
    "node_modules/lodash/_getAllKeysIn.js"(exports, module) {
      var baseGetAllKeys = require_baseGetAllKeys();
      var getSymbolsIn = require_getSymbolsIn();
      var keysIn = require_keysIn();
      function getAllKeysIn(object) {
        return baseGetAllKeys(object, keysIn, getSymbolsIn);
      }
      module.exports = getAllKeysIn;
    }
  });

  // node_modules/lodash/_DataView.js
  var require_DataView = __commonJS({
    "node_modules/lodash/_DataView.js"(exports, module) {
      var getNative = require_getNative();
      var root = require_root();
      var DataView2 = getNative(root, "DataView");
      module.exports = DataView2;
    }
  });

  // node_modules/lodash/_Promise.js
  var require_Promise = __commonJS({
    "node_modules/lodash/_Promise.js"(exports, module) {
      var getNative = require_getNative();
      var root = require_root();
      var Promise2 = getNative(root, "Promise");
      module.exports = Promise2;
    }
  });

  // node_modules/lodash/_Set.js
  var require_Set = __commonJS({
    "node_modules/lodash/_Set.js"(exports, module) {
      var getNative = require_getNative();
      var root = require_root();
      var Set2 = getNative(root, "Set");
      module.exports = Set2;
    }
  });

  // node_modules/lodash/_WeakMap.js
  var require_WeakMap = __commonJS({
    "node_modules/lodash/_WeakMap.js"(exports, module) {
      var getNative = require_getNative();
      var root = require_root();
      var WeakMap2 = getNative(root, "WeakMap");
      module.exports = WeakMap2;
    }
  });

  // node_modules/lodash/_getTag.js
  var require_getTag = __commonJS({
    "node_modules/lodash/_getTag.js"(exports, module) {
      var DataView2 = require_DataView();
      var Map2 = require_Map();
      var Promise2 = require_Promise();
      var Set2 = require_Set();
      var WeakMap2 = require_WeakMap();
      var baseGetTag = require_baseGetTag();
      var toSource = require_toSource();
      var mapTag = "[object Map]";
      var objectTag = "[object Object]";
      var promiseTag = "[object Promise]";
      var setTag = "[object Set]";
      var weakMapTag = "[object WeakMap]";
      var dataViewTag = "[object DataView]";
      var dataViewCtorString = toSource(DataView2);
      var mapCtorString = toSource(Map2);
      var promiseCtorString = toSource(Promise2);
      var setCtorString = toSource(Set2);
      var weakMapCtorString = toSource(WeakMap2);
      var getTag = baseGetTag;
      if (DataView2 && getTag(new DataView2(new ArrayBuffer(1))) != dataViewTag || Map2 && getTag(new Map2()) != mapTag || Promise2 && getTag(Promise2.resolve()) != promiseTag || Set2 && getTag(new Set2()) != setTag || WeakMap2 && getTag(new WeakMap2()) != weakMapTag) {
        getTag = function(value) {
          var result = baseGetTag(value), Ctor = result == objectTag ? value.constructor : void 0, ctorString = Ctor ? toSource(Ctor) : "";
          if (ctorString) {
            switch (ctorString) {
              case dataViewCtorString:
                return dataViewTag;
              case mapCtorString:
                return mapTag;
              case promiseCtorString:
                return promiseTag;
              case setCtorString:
                return setTag;
              case weakMapCtorString:
                return weakMapTag;
            }
          }
          return result;
        };
      }
      module.exports = getTag;
    }
  });

  // node_modules/lodash/_initCloneArray.js
  var require_initCloneArray = __commonJS({
    "node_modules/lodash/_initCloneArray.js"(exports, module) {
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      function initCloneArray(array) {
        var length = array.length, result = new array.constructor(length);
        if (length && typeof array[0] == "string" && hasOwnProperty.call(array, "index")) {
          result.index = array.index;
          result.input = array.input;
        }
        return result;
      }
      module.exports = initCloneArray;
    }
  });

  // node_modules/lodash/_Uint8Array.js
  var require_Uint8Array = __commonJS({
    "node_modules/lodash/_Uint8Array.js"(exports, module) {
      var root = require_root();
      var Uint8Array2 = root.Uint8Array;
      module.exports = Uint8Array2;
    }
  });

  // node_modules/lodash/_cloneArrayBuffer.js
  var require_cloneArrayBuffer = __commonJS({
    "node_modules/lodash/_cloneArrayBuffer.js"(exports, module) {
      var Uint8Array2 = require_Uint8Array();
      function cloneArrayBuffer(arrayBuffer) {
        var result = new arrayBuffer.constructor(arrayBuffer.byteLength);
        new Uint8Array2(result).set(new Uint8Array2(arrayBuffer));
        return result;
      }
      module.exports = cloneArrayBuffer;
    }
  });

  // node_modules/lodash/_cloneDataView.js
  var require_cloneDataView = __commonJS({
    "node_modules/lodash/_cloneDataView.js"(exports, module) {
      var cloneArrayBuffer = require_cloneArrayBuffer();
      function cloneDataView(dataView, isDeep) {
        var buffer = isDeep ? cloneArrayBuffer(dataView.buffer) : dataView.buffer;
        return new dataView.constructor(buffer, dataView.byteOffset, dataView.byteLength);
      }
      module.exports = cloneDataView;
    }
  });

  // node_modules/lodash/_cloneRegExp.js
  var require_cloneRegExp = __commonJS({
    "node_modules/lodash/_cloneRegExp.js"(exports, module) {
      var reFlags = /\w*$/;
      function cloneRegExp(regexp) {
        var result = new regexp.constructor(regexp.source, reFlags.exec(regexp));
        result.lastIndex = regexp.lastIndex;
        return result;
      }
      module.exports = cloneRegExp;
    }
  });

  // node_modules/lodash/_cloneSymbol.js
  var require_cloneSymbol = __commonJS({
    "node_modules/lodash/_cloneSymbol.js"(exports, module) {
      var Symbol2 = require_Symbol();
      var symbolProto = Symbol2 ? Symbol2.prototype : void 0;
      var symbolValueOf = symbolProto ? symbolProto.valueOf : void 0;
      function cloneSymbol(symbol) {
        return symbolValueOf ? Object(symbolValueOf.call(symbol)) : {};
      }
      module.exports = cloneSymbol;
    }
  });

  // node_modules/lodash/_cloneTypedArray.js
  var require_cloneTypedArray = __commonJS({
    "node_modules/lodash/_cloneTypedArray.js"(exports, module) {
      var cloneArrayBuffer = require_cloneArrayBuffer();
      function cloneTypedArray(typedArray, isDeep) {
        var buffer = isDeep ? cloneArrayBuffer(typedArray.buffer) : typedArray.buffer;
        return new typedArray.constructor(buffer, typedArray.byteOffset, typedArray.length);
      }
      module.exports = cloneTypedArray;
    }
  });

  // node_modules/lodash/_initCloneByTag.js
  var require_initCloneByTag = __commonJS({
    "node_modules/lodash/_initCloneByTag.js"(exports, module) {
      var cloneArrayBuffer = require_cloneArrayBuffer();
      var cloneDataView = require_cloneDataView();
      var cloneRegExp = require_cloneRegExp();
      var cloneSymbol = require_cloneSymbol();
      var cloneTypedArray = require_cloneTypedArray();
      var boolTag = "[object Boolean]";
      var dateTag = "[object Date]";
      var mapTag = "[object Map]";
      var numberTag = "[object Number]";
      var regexpTag = "[object RegExp]";
      var setTag = "[object Set]";
      var stringTag = "[object String]";
      var symbolTag = "[object Symbol]";
      var arrayBufferTag = "[object ArrayBuffer]";
      var dataViewTag = "[object DataView]";
      var float32Tag = "[object Float32Array]";
      var float64Tag = "[object Float64Array]";
      var int8Tag = "[object Int8Array]";
      var int16Tag = "[object Int16Array]";
      var int32Tag = "[object Int32Array]";
      var uint8Tag = "[object Uint8Array]";
      var uint8ClampedTag = "[object Uint8ClampedArray]";
      var uint16Tag = "[object Uint16Array]";
      var uint32Tag = "[object Uint32Array]";
      function initCloneByTag(object, tag, isDeep) {
        var Ctor = object.constructor;
        switch (tag) {
          case arrayBufferTag:
            return cloneArrayBuffer(object);
          case boolTag:
          case dateTag:
            return new Ctor(+object);
          case dataViewTag:
            return cloneDataView(object, isDeep);
          case float32Tag:
          case float64Tag:
          case int8Tag:
          case int16Tag:
          case int32Tag:
          case uint8Tag:
          case uint8ClampedTag:
          case uint16Tag:
          case uint32Tag:
            return cloneTypedArray(object, isDeep);
          case mapTag:
            return new Ctor();
          case numberTag:
          case stringTag:
            return new Ctor(object);
          case regexpTag:
            return cloneRegExp(object);
          case setTag:
            return new Ctor();
          case symbolTag:
            return cloneSymbol(object);
        }
      }
      module.exports = initCloneByTag;
    }
  });

  // node_modules/lodash/_baseCreate.js
  var require_baseCreate = __commonJS({
    "node_modules/lodash/_baseCreate.js"(exports, module) {
      var isObject2 = require_isObject();
      var objectCreate = Object.create;
      var baseCreate = /* @__PURE__ */ (function() {
        function object() {
        }
        return function(proto) {
          if (!isObject2(proto)) {
            return {};
          }
          if (objectCreate) {
            return objectCreate(proto);
          }
          object.prototype = proto;
          var result = new object();
          object.prototype = void 0;
          return result;
        };
      })();
      module.exports = baseCreate;
    }
  });

  // node_modules/lodash/_initCloneObject.js
  var require_initCloneObject = __commonJS({
    "node_modules/lodash/_initCloneObject.js"(exports, module) {
      var baseCreate = require_baseCreate();
      var getPrototype = require_getPrototype();
      var isPrototype = require_isPrototype();
      function initCloneObject(object) {
        return typeof object.constructor == "function" && !isPrototype(object) ? baseCreate(getPrototype(object)) : {};
      }
      module.exports = initCloneObject;
    }
  });

  // node_modules/lodash/_baseIsMap.js
  var require_baseIsMap = __commonJS({
    "node_modules/lodash/_baseIsMap.js"(exports, module) {
      var getTag = require_getTag();
      var isObjectLike = require_isObjectLike();
      var mapTag = "[object Map]";
      function baseIsMap(value) {
        return isObjectLike(value) && getTag(value) == mapTag;
      }
      module.exports = baseIsMap;
    }
  });

  // node_modules/lodash/isMap.js
  var require_isMap = __commonJS({
    "node_modules/lodash/isMap.js"(exports, module) {
      var baseIsMap = require_baseIsMap();
      var baseUnary = require_baseUnary();
      var nodeUtil = require_nodeUtil();
      var nodeIsMap = nodeUtil && nodeUtil.isMap;
      var isMap = nodeIsMap ? baseUnary(nodeIsMap) : baseIsMap;
      module.exports = isMap;
    }
  });

  // node_modules/lodash/_baseIsSet.js
  var require_baseIsSet = __commonJS({
    "node_modules/lodash/_baseIsSet.js"(exports, module) {
      var getTag = require_getTag();
      var isObjectLike = require_isObjectLike();
      var setTag = "[object Set]";
      function baseIsSet(value) {
        return isObjectLike(value) && getTag(value) == setTag;
      }
      module.exports = baseIsSet;
    }
  });

  // node_modules/lodash/isSet.js
  var require_isSet = __commonJS({
    "node_modules/lodash/isSet.js"(exports, module) {
      var baseIsSet = require_baseIsSet();
      var baseUnary = require_baseUnary();
      var nodeUtil = require_nodeUtil();
      var nodeIsSet = nodeUtil && nodeUtil.isSet;
      var isSet = nodeIsSet ? baseUnary(nodeIsSet) : baseIsSet;
      module.exports = isSet;
    }
  });

  // node_modules/lodash/_baseClone.js
  var require_baseClone = __commonJS({
    "node_modules/lodash/_baseClone.js"(exports, module) {
      var Stack = require_Stack();
      var arrayEach = require_arrayEach();
      var assignValue = require_assignValue();
      var baseAssign = require_baseAssign();
      var baseAssignIn = require_baseAssignIn();
      var cloneBuffer = require_cloneBuffer();
      var copyArray = require_copyArray();
      var copySymbols = require_copySymbols();
      var copySymbolsIn = require_copySymbolsIn();
      var getAllKeys = require_getAllKeys();
      var getAllKeysIn = require_getAllKeysIn();
      var getTag = require_getTag();
      var initCloneArray = require_initCloneArray();
      var initCloneByTag = require_initCloneByTag();
      var initCloneObject = require_initCloneObject();
      var isArray = require_isArray();
      var isBuffer = require_isBuffer();
      var isMap = require_isMap();
      var isObject2 = require_isObject();
      var isSet = require_isSet();
      var keys = require_keys();
      var keysIn = require_keysIn();
      var CLONE_DEEP_FLAG = 1;
      var CLONE_FLAT_FLAG = 2;
      var CLONE_SYMBOLS_FLAG = 4;
      var argsTag = "[object Arguments]";
      var arrayTag = "[object Array]";
      var boolTag = "[object Boolean]";
      var dateTag = "[object Date]";
      var errorTag = "[object Error]";
      var funcTag = "[object Function]";
      var genTag = "[object GeneratorFunction]";
      var mapTag = "[object Map]";
      var numberTag = "[object Number]";
      var objectTag = "[object Object]";
      var regexpTag = "[object RegExp]";
      var setTag = "[object Set]";
      var stringTag = "[object String]";
      var symbolTag = "[object Symbol]";
      var weakMapTag = "[object WeakMap]";
      var arrayBufferTag = "[object ArrayBuffer]";
      var dataViewTag = "[object DataView]";
      var float32Tag = "[object Float32Array]";
      var float64Tag = "[object Float64Array]";
      var int8Tag = "[object Int8Array]";
      var int16Tag = "[object Int16Array]";
      var int32Tag = "[object Int32Array]";
      var uint8Tag = "[object Uint8Array]";
      var uint8ClampedTag = "[object Uint8ClampedArray]";
      var uint16Tag = "[object Uint16Array]";
      var uint32Tag = "[object Uint32Array]";
      var cloneableTags = {};
      cloneableTags[argsTag] = cloneableTags[arrayTag] = cloneableTags[arrayBufferTag] = cloneableTags[dataViewTag] = cloneableTags[boolTag] = cloneableTags[dateTag] = cloneableTags[float32Tag] = cloneableTags[float64Tag] = cloneableTags[int8Tag] = cloneableTags[int16Tag] = cloneableTags[int32Tag] = cloneableTags[mapTag] = cloneableTags[numberTag] = cloneableTags[objectTag] = cloneableTags[regexpTag] = cloneableTags[setTag] = cloneableTags[stringTag] = cloneableTags[symbolTag] = cloneableTags[uint8Tag] = cloneableTags[uint8ClampedTag] = cloneableTags[uint16Tag] = cloneableTags[uint32Tag] = true;
      cloneableTags[errorTag] = cloneableTags[funcTag] = cloneableTags[weakMapTag] = false;
      function baseClone(value, bitmask, customizer, key, object, stack) {
        var result, isDeep = bitmask & CLONE_DEEP_FLAG, isFlat = bitmask & CLONE_FLAT_FLAG, isFull = bitmask & CLONE_SYMBOLS_FLAG;
        if (customizer) {
          result = object ? customizer(value, key, object, stack) : customizer(value);
        }
        if (result !== void 0) {
          return result;
        }
        if (!isObject2(value)) {
          return value;
        }
        var isArr = isArray(value);
        if (isArr) {
          result = initCloneArray(value);
          if (!isDeep) {
            return copyArray(value, result);
          }
        } else {
          var tag = getTag(value), isFunc = tag == funcTag || tag == genTag;
          if (isBuffer(value)) {
            return cloneBuffer(value, isDeep);
          }
          if (tag == objectTag || tag == argsTag || isFunc && !object) {
            result = isFlat || isFunc ? {} : initCloneObject(value);
            if (!isDeep) {
              return isFlat ? copySymbolsIn(value, baseAssignIn(result, value)) : copySymbols(value, baseAssign(result, value));
            }
          } else {
            if (!cloneableTags[tag]) {
              return object ? value : {};
            }
            result = initCloneByTag(value, tag, isDeep);
          }
        }
        stack || (stack = new Stack());
        var stacked = stack.get(value);
        if (stacked) {
          return stacked;
        }
        stack.set(value, result);
        if (isSet(value)) {
          value.forEach(function(subValue) {
            result.add(baseClone(subValue, bitmask, customizer, subValue, value, stack));
          });
        } else if (isMap(value)) {
          value.forEach(function(subValue, key2) {
            result.set(key2, baseClone(subValue, bitmask, customizer, key2, value, stack));
          });
        }
        var keysFunc = isFull ? isFlat ? getAllKeysIn : getAllKeys : isFlat ? keysIn : keys;
        var props = isArr ? void 0 : keysFunc(value);
        arrayEach(props || value, function(subValue, key2) {
          if (props) {
            key2 = subValue;
            subValue = value[key2];
          }
          assignValue(result, key2, baseClone(subValue, bitmask, customizer, key2, value, stack));
        });
        return result;
      }
      module.exports = baseClone;
    }
  });

  // node_modules/lodash/cloneDeep.js
  var require_cloneDeep = __commonJS({
    "node_modules/lodash/cloneDeep.js"(exports, module) {
      var baseClone = require_baseClone();
      var CLONE_DEEP_FLAG = 1;
      var CLONE_SYMBOLS_FLAG = 4;
      function cloneDeep(value) {
        return baseClone(value, CLONE_DEEP_FLAG | CLONE_SYMBOLS_FLAG);
      }
      module.exports = cloneDeep;
    }
  });

  // node_modules/@pipecat-ai/client-js/dist/index.module.js
  var import_events = __toESM(require_events());

  // node_modules/uuid/dist/esm-browser/stringify.js
  var byteToHex = [];
  for (let i = 0; i < 256; ++i) {
    byteToHex.push((i + 256).toString(16).slice(1));
  }
  function unsafeStringify(arr, offset = 0) {
    return (byteToHex[arr[offset + 0]] + byteToHex[arr[offset + 1]] + byteToHex[arr[offset + 2]] + byteToHex[arr[offset + 3]] + "-" + byteToHex[arr[offset + 4]] + byteToHex[arr[offset + 5]] + "-" + byteToHex[arr[offset + 6]] + byteToHex[arr[offset + 7]] + "-" + byteToHex[arr[offset + 8]] + byteToHex[arr[offset + 9]] + "-" + byteToHex[arr[offset + 10]] + byteToHex[arr[offset + 11]] + byteToHex[arr[offset + 12]] + byteToHex[arr[offset + 13]] + byteToHex[arr[offset + 14]] + byteToHex[arr[offset + 15]]).toLowerCase();
  }

  // node_modules/uuid/dist/esm-browser/rng.js
  var getRandomValues;
  var rnds8 = new Uint8Array(16);
  function rng() {
    if (!getRandomValues) {
      if (typeof crypto === "undefined" || !crypto.getRandomValues) {
        throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
      }
      getRandomValues = crypto.getRandomValues.bind(crypto);
    }
    return getRandomValues(rnds8);
  }

  // node_modules/uuid/dist/esm-browser/native.js
  var randomUUID = typeof crypto !== "undefined" && crypto.randomUUID && crypto.randomUUID.bind(crypto);
  var native_default = { randomUUID };

  // node_modules/uuid/dist/esm-browser/v4.js
  function v4(options, buf, offset) {
    if (native_default.randomUUID && !buf && !options) {
      return native_default.randomUUID();
    }
    options = options || {};
    const rnds = options.random ?? options.rng?.() ?? rng();
    if (rnds.length < 16) {
      throw new Error("Random bytes length must be >= 16");
    }
    rnds[6] = rnds[6] & 15 | 64;
    rnds[8] = rnds[8] & 63 | 128;
    if (buf) {
      offset = offset || 0;
      if (offset < 0 || offset + 16 > buf.length) {
        throw new RangeError(`UUID byte range ${offset}:${offset + 15} is out of buffer bounds`);
      }
      for (let i = 0; i < 16; ++i) {
        buf[offset + i] = rnds[i];
      }
      return buf;
    }
    return unsafeStringify(rnds);
  }
  var v4_default = v4;

  // node_modules/bowser/bowser.mjs
  var BROWSER_ALIASES_MAP = {
    AmazonBot: "amazonbot",
    "Amazon Silk": "amazon_silk",
    "Android Browser": "android",
    BaiduSpider: "baiduspider",
    Bada: "bada",
    "Bertina Browser": "bertina",
    BingCrawler: "bingcrawler",
    Brave: "brave",
    BlackBerry: "blackberry",
    "ChatGPT-User": "chatgpt_user",
    Chrome: "chrome",
    ClaudeBot: "claudebot",
    Chromium: "chromium",
    Diffbot: "diffbot",
    DuckDuckBot: "duckduckbot",
    DuckDuckGo: "duckduckgo",
    Electron: "electron",
    Epiphany: "epiphany",
    FacebookExternalHit: "facebookexternalhit",
    Firefox: "firefox",
    Freebox: "freebox",
    Focus: "focus",
    Generic: "generic",
    "Google Search": "google_search",
    Googlebot: "googlebot",
    GPTBot: "gptbot",
    "HeyTap Browser": "heytap",
    "Internet Explorer": "ie",
    InternetArchiveCrawler: "internetarchivecrawler",
    "K-Meleon": "k_meleon",
    Ladybird: "ladybird",
    LibreWolf: "librewolf",
    Linespider: "linespider",
    Maxthon: "maxthon",
    "Meta-ExternalAds": "meta_externalads",
    "Meta-ExternalAgent": "meta_externalagent",
    "Meta-ExternalFetcher": "meta_externalfetcher",
    "Meta-WebIndexer": "meta_webindexer",
    "Microsoft Edge": "edge",
    "MZ Browser": "mz",
    "NAVER Whale Browser": "naver",
    "OAI-SearchBot": "oai_searchbot",
    Omgilibot: "omgilibot",
    Opera: "opera",
    "Opera Coast": "opera_coast",
    "Pale Moon": "pale_moon",
    PerplexityBot: "perplexitybot",
    "Perplexity-User": "perplexity_user",
    PhantomJS: "phantomjs",
    PingdomBot: "pingdombot",
    Puffin: "puffin",
    QQ: "qq",
    QQLite: "qqlite",
    QupZilla: "qupzilla",
    Roku: "roku",
    Safari: "safari",
    Sailfish: "sailfish",
    "Samsung Internet for Android": "samsung_internet",
    SlackBot: "slackbot",
    SeaMonkey: "seamonkey",
    Sleipnir: "sleipnir",
    "Sogou Browser": "sogou",
    Swing: "swing",
    Tizen: "tizen",
    "UC Browser": "uc",
    "Vivo Browser": "vivo",
    Vivaldi: "vivaldi",
    "WebOS Browser": "webos",
    WeChat: "wechat",
    YahooSlurp: "yahooslurp",
    "Yandex Browser": "yandex",
    YandexBot: "yandexbot",
    YouBot: "youbot"
  };
  var BROWSER_MAP = {
    amazonbot: "AmazonBot",
    amazon_silk: "Amazon Silk",
    android: "Android Browser",
    baiduspider: "BaiduSpider",
    bada: "Bada",
    bertina: "Bertina Browser",
    bingcrawler: "BingCrawler",
    blackberry: "BlackBerry",
    brave: "Brave",
    chatgpt_user: "ChatGPT-User",
    chrome: "Chrome",
    claudebot: "ClaudeBot",
    chromium: "Chromium",
    diffbot: "Diffbot",
    duckduckbot: "DuckDuckBot",
    duckduckgo: "DuckDuckGo",
    edge: "Microsoft Edge",
    electron: "Electron",
    epiphany: "Epiphany",
    facebookexternalhit: "FacebookExternalHit",
    firefox: "Firefox",
    freebox: "Freebox",
    focus: "Focus",
    generic: "Generic",
    google_search: "Google Search",
    googlebot: "Googlebot",
    gptbot: "GPTBot",
    heytap: "HeyTap Browser",
    ie: "Internet Explorer",
    internetarchivecrawler: "InternetArchiveCrawler",
    k_meleon: "K-Meleon",
    ladybird: "Ladybird",
    librewolf: "LibreWolf",
    linespider: "Linespider",
    maxthon: "Maxthon",
    meta_externalads: "Meta-ExternalAds",
    meta_externalagent: "Meta-ExternalAgent",
    meta_externalfetcher: "Meta-ExternalFetcher",
    meta_webindexer: "Meta-WebIndexer",
    mz: "MZ Browser",
    naver: "NAVER Whale Browser",
    oai_searchbot: "OAI-SearchBot",
    omgilibot: "Omgilibot",
    opera: "Opera",
    opera_coast: "Opera Coast",
    pale_moon: "Pale Moon",
    perplexitybot: "PerplexityBot",
    perplexity_user: "Perplexity-User",
    phantomjs: "PhantomJS",
    pingdombot: "PingdomBot",
    puffin: "Puffin",
    qq: "QQ Browser",
    qqlite: "QQ Browser Lite",
    qupzilla: "QupZilla",
    roku: "Roku",
    safari: "Safari",
    sailfish: "Sailfish",
    samsung_internet: "Samsung Internet for Android",
    seamonkey: "SeaMonkey",
    slackbot: "SlackBot",
    sleipnir: "Sleipnir",
    sogou: "Sogou Browser",
    swing: "Swing",
    tizen: "Tizen",
    uc: "UC Browser",
    vivo: "Vivo Browser",
    vivaldi: "Vivaldi",
    webos: "WebOS Browser",
    wechat: "WeChat",
    yahooslurp: "YahooSlurp",
    yandex: "Yandex Browser",
    yandexbot: "YandexBot",
    youbot: "YouBot"
  };
  var PLATFORMS_MAP = {
    bot: "bot",
    desktop: "desktop",
    mobile: "mobile",
    tablet: "tablet",
    tv: "tv"
  };
  var OS_MAP = {
    Android: "Android",
    Bada: "Bada",
    BlackBerry: "BlackBerry",
    ChromeOS: "Chrome OS",
    HarmonyOS: "HarmonyOS",
    iOS: "iOS",
    Linux: "Linux",
    MacOS: "macOS",
    PlayStation4: "PlayStation 4",
    Roku: "Roku",
    Tizen: "Tizen",
    WebOS: "WebOS",
    Windows: "Windows",
    WindowsPhone: "Windows Phone"
  };
  var ENGINE_MAP = {
    Blink: "Blink",
    EdgeHTML: "EdgeHTML",
    Gecko: "Gecko",
    LibWeb: "LibWeb",
    Presto: "Presto",
    Trident: "Trident",
    WebKit: "WebKit"
  };
  var Utils = /* @__PURE__ */ (function() {
    function Utils2() {
    }
    Utils2.getFirstMatch = function getFirstMatch(regexp, ua) {
      var match = ua.match(regexp);
      return match && match.length > 0 && match[1] || "";
    };
    Utils2.getSecondMatch = function getSecondMatch(regexp, ua) {
      var match = ua.match(regexp);
      return match && match.length > 1 && match[2] || "";
    };
    Utils2.matchAndReturnConst = function matchAndReturnConst(regexp, ua, _const) {
      if (regexp.test(ua)) return _const;
    };
    Utils2.isFirefoxOnIpad = function isFirefoxOnIpad(ua) {
      var macIndex = ua.indexOf("Macintosh");
      if (macIndex === -1) return false;
      var fxiosIndex = ua.indexOf(" FxiOS", macIndex + 9);
      return fxiosIndex !== -1 && ua.indexOf("/", fxiosIndex + 6) !== -1;
    };
    Utils2.getWindowsVersionName = function getWindowsVersionName(version) {
      switch (version) {
        case "NT":
          return "NT";
        case "XP":
          return "XP";
        case "NT 5.0":
          return "2000";
        case "NT 5.1":
          return "XP";
        case "NT 5.2":
          return "2003";
        case "NT 6.0":
          return "Vista";
        case "NT 6.1":
          return "7";
        case "NT 6.2":
          return "8";
        case "NT 6.3":
          return "8.1";
        case "NT 10.0":
          return "10";
        default:
          return;
      }
    };
    Utils2.getMacOSVersionName = function getMacOSVersionName(version) {
      var v = version.split(".").splice(0, 2).map(function(s) {
        return parseInt(s, 10) || 0;
      });
      v.push(0);
      var major = v[0];
      var minor = v[1];
      if (major === 10) switch (minor) {
        case 5:
          return "Leopard";
        case 6:
          return "Snow Leopard";
        case 7:
          return "Lion";
        case 8:
          return "Mountain Lion";
        case 9:
          return "Mavericks";
        case 10:
          return "Yosemite";
        case 11:
          return "El Capitan";
        case 12:
          return "Sierra";
        case 13:
          return "High Sierra";
        case 14:
          return "Mojave";
        case 15:
          return "Catalina";
        default:
          return;
      }
      switch (major) {
        case 11:
          return "Big Sur";
        case 12:
          return "Monterey";
        case 13:
          return "Ventura";
        case 14:
          return "Sonoma";
        case 15:
          return "Sequoia";
        default:
          return;
      }
    };
    Utils2.getAndroidVersionName = function getAndroidVersionName(version) {
      var v = version.split(".").splice(0, 2).map(function(s) {
        return parseInt(s, 10) || 0;
      });
      v.push(0);
      if (v[0] === 1 && v[1] < 5) return void 0;
      if (v[0] === 1 && v[1] < 6) return "Cupcake";
      if (v[0] === 1 && v[1] >= 6) return "Donut";
      if (v[0] === 2 && v[1] < 2) return "Eclair";
      if (v[0] === 2 && v[1] === 2) return "Froyo";
      if (v[0] === 2 && v[1] > 2) return "Gingerbread";
      if (v[0] === 3) return "Honeycomb";
      if (v[0] === 4 && v[1] < 1) return "Ice Cream Sandwich";
      if (v[0] === 4 && v[1] < 4) return "Jelly Bean";
      if (v[0] === 4 && v[1] >= 4) return "KitKat";
      if (v[0] === 5) return "Lollipop";
      if (v[0] === 6) return "Marshmallow";
      if (v[0] === 7) return "Nougat";
      if (v[0] === 8) return "Oreo";
      if (v[0] === 9) return "Pie";
    };
    Utils2.getVersionPrecision = function getVersionPrecision(version) {
      return version.split(".").length;
    };
    Utils2.compareVersions = function compareVersions(versionA, versionB, isLoose) {
      if (isLoose === void 0) isLoose = false;
      var versionAPrecision = Utils2.getVersionPrecision(versionA);
      var versionBPrecision = Utils2.getVersionPrecision(versionB);
      var precision = Math.max(versionAPrecision, versionBPrecision);
      var lastPrecision = 0;
      var chunks = Utils2.map([versionA, versionB], function(version) {
        var delta = precision - Utils2.getVersionPrecision(version);
        var _version = version + new Array(delta + 1).join(".0");
        return Utils2.map(_version.split("."), function(chunk) {
          return new Array(20 - chunk.length).join("0") + chunk;
        }).reverse();
      });
      if (isLoose) lastPrecision = precision - Math.min(versionAPrecision, versionBPrecision);
      precision -= 1;
      while (precision >= lastPrecision) {
        if (chunks[0][precision] > chunks[1][precision]) return 1;
        if (chunks[0][precision] === chunks[1][precision]) {
          if (precision === lastPrecision) return 0;
          precision -= 1;
        } else if (chunks[0][precision] < chunks[1][precision]) return -1;
      }
    };
    Utils2.map = function map(arr, iterator) {
      var result = [];
      var i;
      if (Array.prototype.map) return Array.prototype.map.call(arr, iterator);
      for (i = 0; i < arr.length; i += 1) result.push(iterator(arr[i]));
      return result;
    };
    Utils2.find = function find(arr, predicate) {
      var i;
      var l;
      if (Array.prototype.find) return Array.prototype.find.call(arr, predicate);
      for (i = 0, l = arr.length; i < l; i += 1) {
        var value = arr[i];
        if (predicate(value, i)) return value;
      }
    };
    Utils2.assign = function assign(obj) {
      var result = obj;
      var i;
      var l;
      for (var _len = arguments.length, assigners = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) assigners[_key - 1] = arguments[_key];
      if (Object.assign) return Object.assign.apply(Object, [obj].concat(assigners));
      var _loop = function _loop2() {
        var assigner = assigners[i];
        if (typeof assigner === "object" && assigner !== null) Object.keys(assigner).forEach(function(key) {
          result[key] = assigner[key];
        });
      };
      for (i = 0, l = assigners.length; i < l; i += 1) _loop();
      return obj;
    };
    Utils2.getBrowserAlias = function getBrowserAlias(browserName) {
      return BROWSER_ALIASES_MAP[browserName];
    };
    Utils2.getBrowserTypeByAlias = function getBrowserTypeByAlias(browserAlias) {
      return BROWSER_MAP[browserAlias] || "";
    };
    return Utils2;
  })();
  var commonVersionIdentifier = /version\/(\d+(\.?_?\d+)+)/i;
  var browsersList = [{
    test: [/gptbot/i],
    describe: function describe(ua) {
      var browser = {
        name: "GPTBot"
      };
      var version = Utils.getFirstMatch(/gptbot\/(\d+(\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/chatgpt-user/i],
    describe: function describe2(ua) {
      var browser = {
        name: "ChatGPT-User"
      };
      var version = Utils.getFirstMatch(/chatgpt-user\/(\d+(\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/oai-searchbot/i],
    describe: function describe3(ua) {
      var browser = {
        name: "OAI-SearchBot"
      };
      var version = Utils.getFirstMatch(/oai-searchbot\/(\d+(\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/claudebot/i, /claude-web/i, /claude-user/i, /claude-searchbot/i],
    describe: function describe4(ua) {
      var browser = {
        name: "ClaudeBot"
      };
      var version = Utils.getFirstMatch(/(?:claudebot|claude-web|claude-user|claude-searchbot)\/(\d+(\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/omgilibot/i, /webzio-extended/i],
    describe: function describe5(ua) {
      var browser = {
        name: "Omgilibot"
      };
      var version = Utils.getFirstMatch(/(?:omgilibot|webzio-extended)\/(\d+(\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/diffbot/i],
    describe: function describe6(ua) {
      var browser = {
        name: "Diffbot"
      };
      var version = Utils.getFirstMatch(/diffbot\/(\d+(\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/perplexitybot/i],
    describe: function describe7(ua) {
      var browser = {
        name: "PerplexityBot"
      };
      var version = Utils.getFirstMatch(/perplexitybot\/(\d+(\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/perplexity-user/i],
    describe: function describe8(ua) {
      var browser = {
        name: "Perplexity-User"
      };
      var version = Utils.getFirstMatch(/perplexity-user\/(\d+(\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/youbot/i],
    describe: function describe9(ua) {
      var browser = {
        name: "YouBot"
      };
      var version = Utils.getFirstMatch(/youbot\/(\d+(\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/meta-webindexer/i],
    describe: function describe10(ua) {
      var browser = {
        name: "Meta-WebIndexer"
      };
      var version = Utils.getFirstMatch(/meta-webindexer\/(\d+(\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/meta-externalads/i],
    describe: function describe11(ua) {
      var browser = {
        name: "Meta-ExternalAds"
      };
      var version = Utils.getFirstMatch(/meta-externalads\/(\d+(\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/meta-externalagent/i],
    describe: function describe12(ua) {
      var browser = {
        name: "Meta-ExternalAgent"
      };
      var version = Utils.getFirstMatch(/meta-externalagent\/(\d+(\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/meta-externalfetcher/i],
    describe: function describe13(ua) {
      var browser = {
        name: "Meta-ExternalFetcher"
      };
      var version = Utils.getFirstMatch(/meta-externalfetcher\/(\d+(\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/googlebot/i],
    describe: function describe14(ua) {
      var browser = {
        name: "Googlebot"
      };
      var version = Utils.getFirstMatch(/googlebot\/(\d+(\.\d+))/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/linespider/i],
    describe: function describe15(ua) {
      var browser = {
        name: "Linespider"
      };
      var version = Utils.getFirstMatch(/(?:linespider)(?:-[-\w]{1,64})?[\s/](\d+(\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/amazonbot/i],
    describe: function describe16(ua) {
      var browser = {
        name: "AmazonBot"
      };
      var version = Utils.getFirstMatch(/amazonbot\/(\d+(\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/bingbot/i],
    describe: function describe17(ua) {
      var browser = {
        name: "BingCrawler"
      };
      var version = Utils.getFirstMatch(/bingbot\/(\d+(\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/baiduspider/i],
    describe: function describe18(ua) {
      var browser = {
        name: "BaiduSpider"
      };
      var version = Utils.getFirstMatch(/baiduspider\/(\d+(\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/duckduckbot/i],
    describe: function describe19(ua) {
      var browser = {
        name: "DuckDuckBot"
      };
      var version = Utils.getFirstMatch(/duckduckbot\/(\d+(\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/ia_archiver/i],
    describe: function describe20(ua) {
      var browser = {
        name: "InternetArchiveCrawler"
      };
      var version = Utils.getFirstMatch(/ia_archiver\/(\d+(\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/facebookexternalhit/i, /facebookcatalog/i],
    describe: function describe21() {
      return {
        name: "FacebookExternalHit"
      };
    }
  }, {
    test: [/slackbot/i, /slack-imgProxy/i],
    describe: function describe22(ua) {
      var browser = {
        name: "SlackBot"
      };
      var version = Utils.getFirstMatch(/(?:slackbot|slack-imgproxy)(?:-[-\w]{1,64})?[\s/](\d+(\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/yahoo!?[\s/]*slurp/i],
    describe: function describe23() {
      return {
        name: "YahooSlurp"
      };
    }
  }, {
    test: [/yandexbot/i, /yandexmobilebot/i],
    describe: function describe24() {
      return {
        name: "YandexBot"
      };
    }
  }, {
    test: [/pingdom/i],
    describe: function describe25() {
      return {
        name: "PingdomBot"
      };
    }
  }, {
    test: [/opera/i],
    describe: function describe26(ua) {
      var browser = {
        name: "Opera"
      };
      var version = Utils.getFirstMatch(commonVersionIdentifier, ua) || Utils.getFirstMatch(/(?:opera)[\s/](\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/opr\/|opios/i],
    describe: function describe27(ua) {
      var browser = {
        name: "Opera"
      };
      var version = Utils.getFirstMatch(/(?:opr|opios)[\s/](\d+(?:\.\d+)*)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/SamsungBrowser/i],
    describe: function describe28(ua) {
      var browser = {
        name: "Samsung Internet for Android"
      };
      var version = Utils.getFirstMatch(commonVersionIdentifier, ua) || Utils.getFirstMatch(/(?:SamsungBrowser)[\s/](\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/Whale/i],
    describe: function describe29(ua) {
      var browser = {
        name: "NAVER Whale Browser"
      };
      var version = Utils.getFirstMatch(commonVersionIdentifier, ua) || Utils.getFirstMatch(/(?:whale)[\s/](\d+(?:\.\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/PaleMoon/i],
    describe: function describe30(ua) {
      var browser = {
        name: "Pale Moon"
      };
      var version = Utils.getFirstMatch(commonVersionIdentifier, ua) || Utils.getFirstMatch(/(?:PaleMoon)[\s/](\d+(?:\.\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/HeyTapBrowser/i],
    describe: function describe31(ua) {
      var browser = {
        name: "HeyTap Browser"
      };
      var version = Utils.getFirstMatch(/(?:HeyTapBrowser)[\s/](\d+(?:\.\d+)*)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/VivoBrowser/i],
    describe: function describe32(ua) {
      var browser = {
        name: "Vivo Browser"
      };
      var version = Utils.getFirstMatch(/(?:VivoBrowser)[\s/](\d+(?:\.\d+)*)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/MZBrowser/i],
    describe: function describe33(ua) {
      var browser = {
        name: "MZ Browser"
      };
      var version = Utils.getFirstMatch(/(?:MZBrowser)[\s/](\d+(?:\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/focus/i],
    describe: function describe34(ua) {
      var browser = {
        name: "Focus"
      };
      var version = Utils.getFirstMatch(/(?:focus)[\s/](\d+(?:\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/swing/i],
    describe: function describe35(ua) {
      var browser = {
        name: "Swing"
      };
      var version = Utils.getFirstMatch(/(?:swing)[\s/](\d+(?:\.\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/coast/i],
    describe: function describe36(ua) {
      var browser = {
        name: "Opera Coast"
      };
      var version = Utils.getFirstMatch(commonVersionIdentifier, ua) || Utils.getFirstMatch(/(?:coast)[\s/](\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/opt\/\d+(?:.?_?\d+)+/i],
    describe: function describe37(ua) {
      var browser = {
        name: "Opera Touch"
      };
      var version = Utils.getFirstMatch(/(?:opt)[\s/](\d+(\.?_?\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/\sbertina\//i],
    describe: function describe38(ua) {
      var browser = {
        name: "Bertina Browser"
      };
      var version = Utils.getFirstMatch(/(?:bertina)\/(\d+(\.?_?\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/yabrowser/i],
    describe: function describe39(ua) {
      var browser = {
        name: "Yandex Browser"
      };
      var version = Utils.getFirstMatch(/(?:yabrowser)[\s/](\d+(\.?_?\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/ucbrowser|ucmobile\//i, /\bucpc\//i, /\bubrowser\//i],
    describe: function describe40(ua) {
      var browser = {
        name: "UC Browser"
      };
      var version = Utils.getFirstMatch(/(?:ucbrowser[\s/]?|ucmobile\/|\bucpc\/|\bubrowser\/)(\d+(\.?_?\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/Maxthon|mxios/i],
    describe: function describe41(ua) {
      var browser = {
        name: "Maxthon"
      };
      var version = Utils.getFirstMatch(commonVersionIdentifier, ua) || Utils.getFirstMatch(/(?:Maxthon|mxios)[\s/](\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/epiphany/i],
    describe: function describe42(ua) {
      var browser = {
        name: "Epiphany"
      };
      var version = Utils.getFirstMatch(commonVersionIdentifier, ua) || Utils.getFirstMatch(/(?:epiphany)[\s/](\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/puffin/i],
    describe: function describe43(ua) {
      var browser = {
        name: "Puffin"
      };
      var version = Utils.getFirstMatch(commonVersionIdentifier, ua) || Utils.getFirstMatch(/(?:puffin)[\s/](\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/sleipnir/i],
    describe: function describe44(ua) {
      var browser = {
        name: "Sleipnir"
      };
      var version = Utils.getFirstMatch(commonVersionIdentifier, ua) || Utils.getFirstMatch(/(?:sleipnir)[\s/](\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/k-meleon/i],
    describe: function describe45(ua) {
      var browser = {
        name: "K-Meleon"
      };
      var version = Utils.getFirstMatch(commonVersionIdentifier, ua) || Utils.getFirstMatch(/(?:k-meleon)[\s/](\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/micromessenger/i],
    describe: function describe46(ua) {
      var browser = {
        name: "WeChat"
      };
      var version = Utils.getFirstMatch(/(?:micromessenger)[\s/](\d+(\.?_?\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/qqbrowser/i],
    describe: function describe47(ua) {
      var browser = {
        name: /qqbrowserlite/i.test(ua) ? "QQ Browser Lite" : "QQ Browser"
      };
      var version = Utils.getFirstMatch(/(?:qqbrowserlite|qqbrowser)[/](\d+(\.?_?\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/msie|trident/i],
    describe: function describe48(ua) {
      var browser = {
        name: "Internet Explorer"
      };
      var version = Utils.getFirstMatch(/(?:msie |rv:)(\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/\sedg\//i],
    describe: function describe49(ua) {
      var browser = {
        name: "Microsoft Edge"
      };
      var version = Utils.getFirstMatch(/\sedg\/(\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/edg([ea]|ios)\//i],
    describe: function describe50(ua) {
      var browser = {
        name: "Microsoft Edge"
      };
      var version = Utils.getSecondMatch(/edg([ea]|ios)\/(\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: function test(parser) {
      if (parser.hasBrand("Vivaldi")) return true;
      return parser.test(/vivaldi/i);
    },
    describe: function describe51(ua, parser) {
      var browser = {
        name: "Vivaldi"
      };
      if (parser) {
        var hintsVersion = parser.getBrandVersion("Vivaldi");
        if (hintsVersion) {
          browser.version = hintsVersion;
          return browser;
        }
      }
      var version = Utils.getFirstMatch(/vivaldi\/(\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/seamonkey/i],
    describe: function describe52(ua) {
      var browser = {
        name: "SeaMonkey"
      };
      var version = Utils.getFirstMatch(/seamonkey\/(\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/sailfish/i],
    describe: function describe53(ua) {
      var browser = {
        name: "Sailfish"
      };
      var version = Utils.getFirstMatch(/sailfish\s?browser\/(\d+(\.\d+)?)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/silk/i],
    describe: function describe54(ua) {
      var browser = {
        name: "Amazon Silk"
      };
      var version = Utils.getFirstMatch(/silk\/(\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/phantom/i],
    describe: function describe55(ua) {
      var browser = {
        name: "PhantomJS"
      };
      var version = Utils.getFirstMatch(/phantomjs\/(\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/slimerjs/i],
    describe: function describe56(ua) {
      var browser = {
        name: "SlimerJS"
      };
      var version = Utils.getFirstMatch(/slimerjs\/(\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/blackberry|\bbb\d+/i, /rim\stablet/i],
    describe: function describe57(ua) {
      var browser = {
        name: "BlackBerry"
      };
      var version = Utils.getFirstMatch(commonVersionIdentifier, ua) || Utils.getFirstMatch(/blackberry[\d]+\/(\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/(web|hpw)[o0]s/i],
    describe: function describe58(ua) {
      var browser = {
        name: "WebOS Browser"
      };
      var version = Utils.getFirstMatch(commonVersionIdentifier, ua) || Utils.getFirstMatch(/w(?:eb)?[o0]sbrowser\/(\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/bada/i],
    describe: function describe59(ua) {
      var browser = {
        name: "Bada"
      };
      var version = Utils.getFirstMatch(/dolfin\/(\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/tizen/i],
    describe: function describe60(ua) {
      var browser = {
        name: "Tizen"
      };
      var version = Utils.getFirstMatch(/(?:tizen\s?)?browser\/(\d+(\.?_?\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/qupzilla/i],
    describe: function describe61(ua) {
      var browser = {
        name: "QupZilla"
      };
      var version = Utils.getFirstMatch(/(?:qupzilla)[\s/](\d+(\.?_?\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/librewolf/i],
    describe: function describe62(ua) {
      var browser = {
        name: "LibreWolf"
      };
      var version = Utils.getFirstMatch(/(?:librewolf)[\s/](\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/firefox|iceweasel|fxios/i],
    describe: function describe63(ua) {
      var browser = {
        name: "Firefox"
      };
      var version = Utils.getFirstMatch(/(?:firefox|iceweasel|fxios)[\s/](\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/electron/i],
    describe: function describe64(ua) {
      var browser = {
        name: "Electron"
      };
      var version = Utils.getFirstMatch(/(?:electron)\/(\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/sogoumobilebrowser/i, /metasr/i, /se 2\.[x]/i],
    describe: function describe65(ua) {
      var browser = {
        name: "Sogou Browser"
      };
      var sogouMobileVersion = Utils.getFirstMatch(/(?:sogoumobilebrowser)[\s/](\d+(\.?_?\d+)+)/i, ua);
      var chromiumVersion = Utils.getFirstMatch(/(?:chrome|crios|crmo)\/(\d+(\.?_?\d+)+)/i, ua);
      var seVersion = Utils.getFirstMatch(/se ([\d.]+)x/i, ua);
      var version = sogouMobileVersion || chromiumVersion || seVersion;
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/MiuiBrowser/i],
    describe: function describe66(ua) {
      var browser = {
        name: "Miui"
      };
      var version = Utils.getFirstMatch(/(?:MiuiBrowser)[\s/](\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: function test2(parser) {
      if (parser.hasBrand("DuckDuckGo")) return true;
      return parser.test(/\sDdg\/[\d.]+$/i);
    },
    describe: function describe67(ua, parser) {
      var browser = {
        name: "DuckDuckGo"
      };
      if (parser) {
        var hintsVersion = parser.getBrandVersion("DuckDuckGo");
        if (hintsVersion) {
          browser.version = hintsVersion;
          return browser;
        }
      }
      var uaVersion = Utils.getFirstMatch(/\sDdg\/([\d.]+)$/i, ua);
      if (uaVersion) browser.version = uaVersion;
      return browser;
    }
  }, {
    test: function test3(parser) {
      return parser.hasBrand("Brave");
    },
    describe: function describe68(ua, parser) {
      var browser = {
        name: "Brave"
      };
      if (parser) {
        var hintsVersion = parser.getBrandVersion("Brave");
        if (hintsVersion) {
          browser.version = hintsVersion;
          return browser;
        }
      }
      return browser;
    }
  }, {
    test: [/chromium/i],
    describe: function describe69(ua) {
      var browser = {
        name: "Chromium"
      };
      var version = Utils.getFirstMatch(/(?:chromium)[\s/](\d+(\.?_?\d+)+)/i, ua) || Utils.getFirstMatch(commonVersionIdentifier, ua) || Utils.getFirstMatch(/(?:chrome)\/(\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/ladybird/i],
    describe: function describe70(ua) {
      var browser = {
        name: "Ladybird"
      };
      var version = Utils.getFirstMatch(/ladybird\/(\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/chrome|crios|crmo/i],
    describe: function describe71(ua) {
      var browser = {
        name: "Chrome"
      };
      var version = Utils.getFirstMatch(/(?:chrome|crios|crmo)\/(\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/\bGSA\//i],
    describe: function describe72(ua) {
      var browser = {
        name: "Google Search"
      };
      var version = Utils.getFirstMatch(/(?:GSA)\/(\d+(\.?_?\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: function test4(parser) {
      var notLikeAndroid = !parser.test(/like android/i);
      var butAndroid = parser.test(/android/i);
      return notLikeAndroid && butAndroid;
    },
    describe: function describe73(ua) {
      var browser = {
        name: "Android Browser"
      };
      var version = Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/playstation 4/i],
    describe: function describe74(ua) {
      var browser = {
        name: "PlayStation 4"
      };
      var version = Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/freebox/i],
    describe: function describe75(ua) {
      var browser = {
        name: "Freebox"
      };
      var version = Utils.getFirstMatch(/navigateur web\/(\d+(\.\d+)+)/i, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/safari|applewebkit/i],
    describe: function describe76(ua) {
      var browser = {
        name: "Safari"
      };
      var version = Utils.getFirstMatch(commonVersionIdentifier, ua);
      if (version) browser.version = version;
      return browser;
    }
  }, {
    test: [/.*/i],
    describe: function describe77(ua) {
      var regexp = ua.search("\\(") !== -1 ? /^(.*)\/([^/]*)[ \t]\((.*)/ : /^(.*)\/([^/]*) /;
      return {
        name: Utils.getFirstMatch(regexp, ua),
        version: Utils.getSecondMatch(regexp, ua)
      };
    }
  }];
  var parser_os_default = [{
    test: [/Roku\/DVP/],
    describe: function describe78(ua) {
      var version = Utils.getFirstMatch(/Roku\/DVP-(\d+\.\d+)/i, ua);
      return {
        name: OS_MAP.Roku,
        version
      };
    }
  }, {
    test: [/windows phone/i],
    describe: function describe79(ua) {
      var version = Utils.getFirstMatch(/windows phone (?:os)?\s?(\d+(\.\d+)*)/i, ua);
      return {
        name: OS_MAP.WindowsPhone,
        version
      };
    }
  }, {
    test: [/windows /i],
    describe: function describe80(ua) {
      var version = Utils.getFirstMatch(/Windows ((NT|XP)( \d\d?.\d)?)/i, ua);
      var versionName = Utils.getWindowsVersionName(version);
      return {
        name: OS_MAP.Windows,
        version,
        versionName
      };
    }
  }, {
    test: function test5(parser) {
      return Utils.isFirefoxOnIpad(parser.getUA());
    },
    describe: function describe81(ua) {
      var result = {
        name: OS_MAP.iOS
      };
      var version = Utils.getSecondMatch(/(Version\/)(\d[\d.]+)/, ua);
      if (version) result.version = version;
      return result;
    }
  }, {
    test: [/macintosh/i],
    describe: function describe82(ua) {
      var version = Utils.getFirstMatch(/mac os x (\d+(\.?_?\d+)+)/i, ua).replace(/[_\s]/g, ".");
      var versionName = Utils.getMacOSVersionName(version);
      var os = {
        name: OS_MAP.MacOS,
        version
      };
      if (versionName) os.versionName = versionName;
      return os;
    }
  }, {
    test: [/(ipod|iphone|ipad)/i],
    describe: function describe83(ua) {
      var version = Utils.getFirstMatch(/os (\d+([_\s]\d+)*) like mac os x/i, ua).replace(/[_\s]/g, ".");
      var safariVersion = Utils.getFirstMatch(/version\/(\d+(\.\d+)*) mobile\/\w+ safari\//i, ua);
      if (/^18(\.|$)/.test(version) && parseInt(safariVersion, 10) >= 26) version = safariVersion;
      return {
        name: OS_MAP.iOS,
        version
      };
    }
  }, {
    test: [/OpenHarmony/i],
    describe: function describe84(ua) {
      var version = Utils.getFirstMatch(/OpenHarmony\s+(\d+(\.\d+)*)/i, ua);
      return {
        name: OS_MAP.HarmonyOS,
        version
      };
    }
  }, {
    test: function test6(parser) {
      var notLikeAndroid = !parser.test(/like android/i);
      var butAndroid = parser.test(/android/i);
      return notLikeAndroid && butAndroid;
    },
    describe: function describe85(ua) {
      var version = Utils.getFirstMatch(/android[\s/-](\d+(\.\d+)*)/i, ua);
      var versionName = Utils.getAndroidVersionName(version);
      var os = {
        name: OS_MAP.Android,
        version
      };
      if (versionName) os.versionName = versionName;
      return os;
    }
  }, {
    test: [/(web|hpw)[o0]s/i],
    describe: function describe86(ua) {
      var version = Utils.getFirstMatch(/(?:web|hpw)[o0]s\/(\d+(\.\d+)*)/i, ua);
      var os = {
        name: OS_MAP.WebOS
      };
      if (version && version.length) os.version = version;
      return os;
    }
  }, {
    test: [/blackberry|\bbb\d+/i, /rim\stablet/i],
    describe: function describe87(ua) {
      var version = Utils.getFirstMatch(/rim\stablet\sos\s(\d+(\.\d+)*)/i, ua) || Utils.getFirstMatch(/blackberry\d+\/(\d+([_\s]\d+)*)/i, ua) || Utils.getFirstMatch(/\bbb(\d+)/i, ua);
      return {
        name: OS_MAP.BlackBerry,
        version
      };
    }
  }, {
    test: [/bada/i],
    describe: function describe88(ua) {
      var version = Utils.getFirstMatch(/bada\/(\d+(\.\d+)*)/i, ua);
      return {
        name: OS_MAP.Bada,
        version
      };
    }
  }, {
    test: [/tizen/i],
    describe: function describe89(ua) {
      var version = Utils.getFirstMatch(/tizen[/\s](\d+(\.\d+)*)/i, ua);
      return {
        name: OS_MAP.Tizen,
        version
      };
    }
  }, {
    test: [/linux/i],
    describe: function describe90() {
      return {
        name: OS_MAP.Linux
      };
    }
  }, {
    test: [/CrOS/],
    describe: function describe91() {
      return {
        name: OS_MAP.ChromeOS
      };
    }
  }, {
    test: [/PlayStation 4/],
    describe: function describe92(ua) {
      var version = Utils.getFirstMatch(/PlayStation 4[/\s](\d+(\.\d+)*)/i, ua);
      return {
        name: OS_MAP.PlayStation4,
        version
      };
    }
  }];
  var parser_platforms_default = [{
    test: [/googlebot/i],
    describe: function describe93() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "Google"
      };
    }
  }, {
    test: [/linespider/i],
    describe: function describe94() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "Line"
      };
    }
  }, {
    test: [/amazonbot/i],
    describe: function describe95() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "Amazon"
      };
    }
  }, {
    test: [/gptbot/i],
    describe: function describe96() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "OpenAI"
      };
    }
  }, {
    test: [/chatgpt-user/i],
    describe: function describe97() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "OpenAI"
      };
    }
  }, {
    test: [/oai-searchbot/i],
    describe: function describe98() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "OpenAI"
      };
    }
  }, {
    test: [/baiduspider/i],
    describe: function describe99() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "Baidu"
      };
    }
  }, {
    test: [/bingbot/i],
    describe: function describe100() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "Bing"
      };
    }
  }, {
    test: [/duckduckbot/i],
    describe: function describe101() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "DuckDuckGo"
      };
    }
  }, {
    test: [/claudebot/i, /claude-web/i, /claude-user/i, /claude-searchbot/i],
    describe: function describe102() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "Anthropic"
      };
    }
  }, {
    test: [/omgilibot/i, /webzio-extended/i],
    describe: function describe103() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "Webz.io"
      };
    }
  }, {
    test: [/diffbot/i],
    describe: function describe104() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "Diffbot"
      };
    }
  }, {
    test: [/perplexitybot/i],
    describe: function describe105() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "Perplexity AI"
      };
    }
  }, {
    test: [/perplexity-user/i],
    describe: function describe106() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "Perplexity AI"
      };
    }
  }, {
    test: [/youbot/i],
    describe: function describe107() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "You.com"
      };
    }
  }, {
    test: [/ia_archiver/i],
    describe: function describe108() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "Internet Archive"
      };
    }
  }, {
    test: [/meta-webindexer/i],
    describe: function describe109() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "Meta"
      };
    }
  }, {
    test: [/meta-externalads/i],
    describe: function describe110() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "Meta"
      };
    }
  }, {
    test: [/meta-externalagent/i],
    describe: function describe111() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "Meta"
      };
    }
  }, {
    test: [/meta-externalfetcher/i],
    describe: function describe112() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "Meta"
      };
    }
  }, {
    test: [/facebookexternalhit/i, /facebookcatalog/i],
    describe: function describe113() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "Meta"
      };
    }
  }, {
    test: [/slackbot/i, /slack-imgProxy/i],
    describe: function describe114() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "Slack"
      };
    }
  }, {
    test: [/yahoo/i],
    describe: function describe115() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "Yahoo"
      };
    }
  }, {
    test: [/yandexbot/i, /yandexmobilebot/i],
    describe: function describe116() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "Yandex"
      };
    }
  }, {
    test: [/pingdom/i],
    describe: function describe117() {
      return {
        type: PLATFORMS_MAP.bot,
        vendor: "Pingdom"
      };
    }
  }, {
    test: [/huawei/i],
    describe: function describe118(ua) {
      var model = Utils.getFirstMatch(/(can-l01)/i, ua) && "Nova";
      var platform = {
        type: PLATFORMS_MAP.mobile,
        vendor: "Huawei"
      };
      if (model) platform.model = model;
      return platform;
    }
  }, {
    test: [/nexus\s*(?:7|8|9|10).*/i],
    describe: function describe119() {
      return {
        type: PLATFORMS_MAP.tablet,
        vendor: "Nexus"
      };
    }
  }, {
    test: [/ipad/i],
    describe: function describe120() {
      return {
        type: PLATFORMS_MAP.tablet,
        vendor: "Apple",
        model: "iPad"
      };
    }
  }, {
    test: function test7(parser) {
      return Utils.isFirefoxOnIpad(parser.getUA());
    },
    describe: function describe121() {
      return {
        type: PLATFORMS_MAP.tablet,
        vendor: "Apple",
        model: "iPad"
      };
    }
  }, {
    test: [/kftt build/i],
    describe: function describe122() {
      return {
        type: PLATFORMS_MAP.tablet,
        vendor: "Amazon",
        model: "Kindle Fire HD 7"
      };
    }
  }, {
    test: [/silk/i],
    describe: function describe123() {
      return {
        type: PLATFORMS_MAP.tablet,
        vendor: "Amazon"
      };
    }
  }, {
    test: [/tablet(?! pc)/i],
    describe: function describe124() {
      return {
        type: PLATFORMS_MAP.tablet
      };
    }
  }, {
    test: function test8(parser) {
      var iDevice = parser.test(/ipod|iphone/i);
      var likeIDevice = parser.test(/like (ipod|iphone)/i);
      return iDevice && !likeIDevice;
    },
    describe: function describe125(ua) {
      var model = Utils.getFirstMatch(/(ipod|iphone)/i, ua);
      return {
        type: PLATFORMS_MAP.mobile,
        vendor: "Apple",
        model
      };
    }
  }, {
    test: [/nexus\s*[0-6].*/i, /galaxy nexus/i],
    describe: function describe126() {
      return {
        type: PLATFORMS_MAP.mobile,
        vendor: "Nexus"
      };
    }
  }, {
    test: [/Nokia/i],
    describe: function describe127(ua) {
      var model = Utils.getFirstMatch(/Nokia\s+([0-9]+(\.[0-9]+)?)/i, ua);
      var platform = {
        type: PLATFORMS_MAP.mobile,
        vendor: "Nokia"
      };
      if (model) platform.model = model;
      return platform;
    }
  }, {
    test: [/[^-]mobi/i],
    describe: function describe128() {
      return {
        type: PLATFORMS_MAP.mobile
      };
    }
  }, {
    test: function test9(parser) {
      return parser.getBrowserName(true) === "blackberry";
    },
    describe: function describe129() {
      return {
        type: PLATFORMS_MAP.mobile,
        vendor: "BlackBerry"
      };
    }
  }, {
    test: function test10(parser) {
      return parser.getBrowserName(true) === "bada";
    },
    describe: function describe130() {
      return {
        type: PLATFORMS_MAP.mobile
      };
    }
  }, {
    test: function test11(parser) {
      return parser.getBrowserName() === "windows phone";
    },
    describe: function describe131() {
      return {
        type: PLATFORMS_MAP.mobile,
        vendor: "Microsoft"
      };
    }
  }, {
    test: function test12(parser) {
      var osMajorVersion = Number(String(parser.getOSVersion()).split(".")[0]);
      return parser.getOSName(true) === "android" && osMajorVersion >= 3;
    },
    describe: function describe132() {
      return {
        type: PLATFORMS_MAP.tablet
      };
    }
  }, {
    test: function test13(parser) {
      return parser.getOSName(true) === "android";
    },
    describe: function describe133() {
      return {
        type: PLATFORMS_MAP.mobile
      };
    }
  }, {
    test: [/smart-?tv|smarttv/i],
    describe: function describe134() {
      return {
        type: PLATFORMS_MAP.tv
      };
    }
  }, {
    test: [/netcast/i],
    describe: function describe135() {
      return {
        type: PLATFORMS_MAP.tv
      };
    }
  }, {
    test: function test14(parser) {
      return parser.getOSName(true) === "macos";
    },
    describe: function describe136() {
      return {
        type: PLATFORMS_MAP.desktop,
        vendor: "Apple"
      };
    }
  }, {
    test: function test15(parser) {
      return parser.getOSName(true) === "windows";
    },
    describe: function describe137() {
      return {
        type: PLATFORMS_MAP.desktop
      };
    }
  }, {
    test: function test16(parser) {
      return parser.getOSName(true) === "linux";
    },
    describe: function describe138() {
      return {
        type: PLATFORMS_MAP.desktop
      };
    }
  }, {
    test: function test17(parser) {
      return parser.getOSName(true) === "chrome os";
    },
    describe: function describe139() {
      return {
        type: PLATFORMS_MAP.desktop
      };
    }
  }, {
    test: function test18(parser) {
      return parser.getOSName(true) === "playstation 4";
    },
    describe: function describe140() {
      return {
        type: PLATFORMS_MAP.tv
      };
    }
  }, {
    test: function test19(parser) {
      return parser.getOSName(true) === "roku";
    },
    describe: function describe141() {
      return {
        type: PLATFORMS_MAP.tv
      };
    }
  }];
  var parser_engines_default = [{
    test: function test20(parser) {
      return parser.getBrowserName(true) === "microsoft edge";
    },
    describe: function describe142(ua) {
      if (/\sedgios\//i.test(ua)) {
        var engine = {
          name: ENGINE_MAP.WebKit
        };
        var _version = Utils.getFirstMatch(/webkit\/(\d+(\.?_?\d+)+)/i, ua);
        if (_version) engine.version = _version;
        return engine;
      }
      if (/\sedga?\//i.test(ua)) return {
        name: ENGINE_MAP.Blink
      };
      var version = Utils.getFirstMatch(/edge\/(\d+(\.?_?\d+)+)/i, ua);
      return {
        name: ENGINE_MAP.EdgeHTML,
        version
      };
    }
  }, {
    test: function test21(parser) {
      return parser.getBrowserName(true) === "ladybird";
    },
    describe: function describe143() {
      return {
        name: ENGINE_MAP.LibWeb
      };
    }
  }, {
    test: [/trident/i],
    describe: function describe144(ua) {
      var engine = {
        name: ENGINE_MAP.Trident
      };
      var version = Utils.getFirstMatch(/trident\/(\d+(\.?_?\d+)+)/i, ua);
      if (version) engine.version = version;
      return engine;
    }
  }, {
    test: function test22(parser) {
      return parser.test(/presto/i);
    },
    describe: function describe145(ua) {
      var engine = {
        name: ENGINE_MAP.Presto
      };
      var version = Utils.getFirstMatch(/presto\/(\d+(\.?_?\d+)+)/i, ua);
      if (version) engine.version = version;
      return engine;
    }
  }, {
    test: function test23(parser) {
      var isGecko = parser.test(/gecko/i);
      var likeGecko = parser.test(/like gecko/i);
      return isGecko && !likeGecko;
    },
    describe: function describe146(ua) {
      var engine = {
        name: ENGINE_MAP.Gecko
      };
      var version = Utils.getFirstMatch(/gecko\/(\d+(\.?_?\d+)+)/i, ua);
      if (version) engine.version = version;
      return engine;
    }
  }, {
    test: [/(apple)?webkit\/537\.36/i],
    describe: function describe147() {
      return {
        name: ENGINE_MAP.Blink
      };
    }
  }, {
    test: [/(apple)?webkit/i],
    describe: function describe148(ua) {
      var engine = {
        name: ENGINE_MAP.WebKit
      };
      var version = Utils.getFirstMatch(/webkit\/(\d+(\.?_?\d+)+)/i, ua);
      if (version) engine.version = version;
      return engine;
    }
  }];
  var Parser = /* @__PURE__ */ (function() {
    function Parser2(UA, skipParsingOrHints, clientHints) {
      if (skipParsingOrHints === void 0) skipParsingOrHints = false;
      if (clientHints === void 0) clientHints = null;
      if (UA === void 0 || UA === null || UA === "") throw new Error("UserAgent parameter can't be empty");
      this._ua = UA;
      var skipParsing = false;
      if (typeof skipParsingOrHints === "boolean") {
        skipParsing = skipParsingOrHints;
        this._hints = clientHints;
      } else if (skipParsingOrHints != null && typeof skipParsingOrHints === "object") this._hints = skipParsingOrHints;
      else this._hints = null;
      this.parsedResult = {};
      if (skipParsing !== true) this.parse();
    }
    var _proto = Parser2.prototype;
    _proto.getHints = function getHints() {
      return this._hints;
    };
    _proto.hasBrand = function hasBrand(brandName) {
      if (!this._hints || !Array.isArray(this._hints.brands)) return false;
      var brandLower = brandName.toLowerCase();
      return this._hints.brands.some(function(b) {
        return b.brand && b.brand.toLowerCase() === brandLower;
      });
    };
    _proto.getBrandVersion = function getBrandVersion(brandName) {
      if (!this._hints || !Array.isArray(this._hints.brands)) return;
      var brandLower = brandName.toLowerCase();
      var brand = Utils.find(this._hints.brands, function(b) {
        return b.brand && b.brand.toLowerCase() === brandLower;
      });
      return brand ? brand.version : void 0;
    };
    _proto.getUA = function getUA() {
      return this._ua;
    };
    _proto.test = function test24(regex) {
      return regex.test(this._ua);
    };
    _proto.parseBrowser = function parseBrowser() {
      var _this = this;
      this.parsedResult.browser = {};
      var browserDescriptor = Utils.find(browsersList, function(_browser) {
        if (typeof _browser.test === "function") return _browser.test(_this);
        if (Array.isArray(_browser.test)) return _browser.test.some(function(condition) {
          return _this.test(condition);
        });
        throw new Error("Browser's test function is not valid");
      });
      if (browserDescriptor) this.parsedResult.browser = browserDescriptor.describe(this.getUA(), this);
      return this.parsedResult.browser;
    };
    _proto.getBrowser = function getBrowser() {
      if (this.parsedResult.browser) return this.parsedResult.browser;
      return this.parseBrowser();
    };
    _proto.getBrowserName = function getBrowserName(toLowerCase) {
      if (toLowerCase) return String(this.getBrowser().name).toLowerCase() || "";
      return this.getBrowser().name || "";
    };
    _proto.getBrowserVersion = function getBrowserVersion() {
      return this.getBrowser().version;
    };
    _proto.getOS = function getOS() {
      if (this.parsedResult.os) return this.parsedResult.os;
      return this.parseOS();
    };
    _proto.parseOS = function parseOS() {
      var _this2 = this;
      this.parsedResult.os = {};
      var os = Utils.find(parser_os_default, function(_os) {
        if (typeof _os.test === "function") return _os.test(_this2);
        if (Array.isArray(_os.test)) return _os.test.some(function(condition) {
          return _this2.test(condition);
        });
        throw new Error("Browser's test function is not valid");
      });
      if (os) this.parsedResult.os = os.describe(this.getUA());
      return this.parsedResult.os;
    };
    _proto.getOSName = function getOSName(toLowerCase) {
      var name = this.getOS().name;
      if (toLowerCase) return String(name).toLowerCase() || "";
      return name || "";
    };
    _proto.getOSVersion = function getOSVersion() {
      return this.getOS().version;
    };
    _proto.getPlatform = function getPlatform() {
      if (this.parsedResult.platform) return this.parsedResult.platform;
      return this.parsePlatform();
    };
    _proto.getPlatformType = function getPlatformType(toLowerCase) {
      if (toLowerCase === void 0) toLowerCase = false;
      var type = this.getPlatform().type;
      if (toLowerCase) return String(type).toLowerCase() || "";
      return type || "";
    };
    _proto.parsePlatform = function parsePlatform() {
      var _this3 = this;
      this.parsedResult.platform = {};
      var platform = Utils.find(parser_platforms_default, function(_platform) {
        if (typeof _platform.test === "function") return _platform.test(_this3);
        if (Array.isArray(_platform.test)) return _platform.test.some(function(condition) {
          return _this3.test(condition);
        });
        throw new Error("Browser's test function is not valid");
      });
      if (platform) this.parsedResult.platform = platform.describe(this.getUA());
      return this.parsedResult.platform;
    };
    _proto.getEngine = function getEngine() {
      if (this.parsedResult.engine) return this.parsedResult.engine;
      return this.parseEngine();
    };
    _proto.getEngineName = function getEngineName(toLowerCase) {
      if (toLowerCase) return String(this.getEngine().name).toLowerCase() || "";
      return this.getEngine().name || "";
    };
    _proto.parseEngine = function parseEngine() {
      var _this4 = this;
      this.parsedResult.engine = {};
      var engine = Utils.find(parser_engines_default, function(_engine) {
        if (typeof _engine.test === "function") return _engine.test(_this4);
        if (Array.isArray(_engine.test)) return _engine.test.some(function(condition) {
          return _this4.test(condition);
        });
        throw new Error("Browser's test function is not valid");
      });
      if (engine) this.parsedResult.engine = engine.describe(this.getUA());
      return this.parsedResult.engine;
    };
    _proto.parse = function parse2() {
      this.parseBrowser();
      this.parseOS();
      this.parsePlatform();
      this.parseEngine();
      return this;
    };
    _proto.getResult = function getResult() {
      return Utils.assign({}, this.parsedResult);
    };
    _proto.satisfies = function satisfies(checkTree) {
      var _this5 = this;
      var platformsAndOSes = {};
      var platformsAndOSCounter = 0;
      var browsers = {};
      var browsersCounter = 0;
      Object.keys(checkTree).forEach(function(key) {
        var currentDefinition = checkTree[key];
        if (typeof currentDefinition === "string" || Array.isArray(currentDefinition)) {
          browsers[key] = currentDefinition;
          browsersCounter += 1;
        } else if (typeof currentDefinition === "object") {
          platformsAndOSes[key] = currentDefinition;
          platformsAndOSCounter += 1;
        }
      });
      if (platformsAndOSCounter > 0) {
        var platformsAndOSNames = Object.keys(platformsAndOSes);
        var OSMatchingDefinition = Utils.find(platformsAndOSNames, function(name) {
          return _this5.isOS(name);
        });
        if (OSMatchingDefinition) {
          var osResult = this.satisfies(platformsAndOSes[OSMatchingDefinition]);
          if (osResult !== void 0) return osResult;
        }
        var platformMatchingDefinition = Utils.find(platformsAndOSNames, function(name) {
          return _this5.isPlatform(name);
        });
        if (platformMatchingDefinition) {
          var platformResult = this.satisfies(platformsAndOSes[platformMatchingDefinition]);
          if (platformResult !== void 0) return platformResult;
        }
      }
      if (browsersCounter > 0) {
        var browserNames = Object.keys(browsers);
        var matchingDefinition = Utils.find(browserNames, function(name) {
          return _this5.isBrowser(name, true);
        });
        if (matchingDefinition !== void 0) return this.compareVersions(browsers[matchingDefinition]);
      }
    };
    _proto.isBrowser = function isBrowser(browserName, includingAlias) {
      if (includingAlias === void 0) includingAlias = false;
      var defaultBrowserName = this.getBrowserName().toLowerCase();
      var browserNameLower = browserName.toLowerCase();
      var alias = Utils.getBrowserTypeByAlias(browserNameLower);
      if (includingAlias && alias) browserNameLower = alias.toLowerCase();
      return browserNameLower === defaultBrowserName;
    };
    _proto.compareVersions = function compareVersions(versionsOrVersion) {
      var _this6 = this;
      if (typeof versionsOrVersion === "string") return this.compareVersion(versionsOrVersion);
      return versionsOrVersion.some(function(version) {
        return _this6.compareVersion(version);
      });
    };
    _proto.compareVersion = function compareVersion(version) {
      var expectedResults = [0];
      var comparableVersion = version;
      var isLoose = false;
      var currentBrowserVersion = this.getBrowserVersion();
      if (typeof currentBrowserVersion !== "string") return;
      if (version[0] === ">" || version[0] === "<") {
        comparableVersion = version.substr(1);
        if (version[1] === "=") {
          isLoose = true;
          comparableVersion = version.substr(2);
        } else expectedResults = [];
        if (version[0] === ">") expectedResults.push(1);
        else expectedResults.push(-1);
      } else if (version[0] === "=") comparableVersion = version.substr(1);
      else if (version[0] === "~") {
        isLoose = true;
        comparableVersion = version.substr(1);
      }
      return expectedResults.indexOf(Utils.compareVersions(currentBrowserVersion, comparableVersion, isLoose)) > -1;
    };
    _proto.isOS = function isOS(osName) {
      return this.getOSName(true) === String(osName).toLowerCase();
    };
    _proto.isPlatform = function isPlatform(platformType) {
      return this.getPlatformType(true) === String(platformType).toLowerCase();
    };
    _proto.isEngine = function isEngine(engineName) {
      return this.getEngineName(true) === String(engineName).toLowerCase();
    };
    _proto.is = function is(anything, includingAlias) {
      if (includingAlias === void 0) includingAlias = false;
      return this.isBrowser(anything, includingAlias) || this.isOS(anything) || this.isPlatform(anything);
    };
    _proto.some = function some(anythings) {
      var _this7 = this;
      if (anythings === void 0) anythings = [];
      return anythings.some(function(anything) {
        return _this7.is(anything);
      });
    };
    return Parser2;
  })();
  function _defineProperties(e, r) {
    for (var t = 0; t < r.length; t++) {
      var o = r[t];
      o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey(o.key), o);
    }
  }
  function _createClass(e, r, t) {
    return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
      writable: false
    }), e;
  }
  function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == typeof i ? i : i + "";
  }
  function _toPrimitive(t, r) {
    if ("object" != typeof t || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r || "default");
      if ("object" != typeof i) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
  }
  var Bowser = /* @__PURE__ */ (function() {
    function Bowser2() {
    }
    Bowser2.getParser = function getParser2(UA, skipParsingOrHints, clientHints) {
      if (skipParsingOrHints === void 0) skipParsingOrHints = false;
      if (clientHints === void 0) clientHints = null;
      if (typeof UA !== "string") throw new Error("UserAgent should be a string");
      return new Parser(UA, skipParsingOrHints, clientHints);
    };
    Bowser2.parse = function parse2(UA, clientHints) {
      if (clientHints === void 0) clientHints = null;
      return new Parser(UA, clientHints).getResult();
    };
    return _createClass(Bowser2, null, [{
      key: "BROWSER_MAP",
      get: function get() {
        return BROWSER_MAP;
      }
    }, {
      key: "ENGINE_MAP",
      get: function get() {
        return ENGINE_MAP;
      }
    }, {
      key: "OS_MAP",
      get: function get() {
        return OS_MAP;
      }
    }, {
      key: "PLATFORMS_MAP",
      get: function get() {
        return PLATFORMS_MAP;
      }
    }]);
  })();
  var parse = Bowser.parse;
  var getParser = Bowser.getParser;

  // node_modules/@pipecat-ai/client-js/dist/index.module.js
  function $parcel$exportWildcard(dest, source) {
    Object.keys(source).forEach(function(key) {
      if (key === "default" || key === "__esModule" || Object.prototype.hasOwnProperty.call(dest, key)) {
        return;
      }
      Object.defineProperty(dest, key, {
        enumerable: true,
        get: function get() {
          return source[key];
        }
      });
    });
    return dest;
  }
  function $parcel$export(e, n, v, s) {
    Object.defineProperty(e, n, { get: v, set: s, enumerable: true, configurable: true });
  }
  function $parcel$interopDefault(a) {
    return a && a.__esModule ? a.default : a;
  }
  var $05fa7b586184a19c$exports = {};
  var $4a4f32f44a93ea38$exports = {};
  $parcel$export($4a4f32f44a93ea38$exports, "A11ySnapshotStreamer", () => $4a4f32f44a93ea38$export$d1b25383c8328718);
  var $490ce42ff92ff39b$var$MAX_DEPTH = 10;
  var $490ce42ff92ff39b$var$MAX_NODES = 200;
  var $490ce42ff92ff39b$var$MAX_CHILDREN_PER_NODE = 50;
  var $490ce42ff92ff39b$var$NAME_MAX = 100;
  var $490ce42ff92ff39b$var$MAX_SELECT_OPTIONS = 20;
  var $490ce42ff92ff39b$var$SELECTION_TEXT_MAX = 2e3;
  var $490ce42ff92ff39b$var$refMap = /* @__PURE__ */ new WeakMap();
  var $490ce42ff92ff39b$var$WeakRefCtor = typeof WeakRef === "undefined" ? void 0 : WeakRef;
  var $490ce42ff92ff39b$var$refToElement = /* @__PURE__ */ new Map();
  var $490ce42ff92ff39b$var$refCounter = 0;
  function $490ce42ff92ff39b$var$getRef(el) {
    const existing = $490ce42ff92ff39b$var$refMap.get(el);
    if (existing) return existing;
    const ref = `e${++$490ce42ff92ff39b$var$refCounter}`;
    $490ce42ff92ff39b$var$refMap.set(el, ref);
    $490ce42ff92ff39b$var$refToElement.set(ref, $490ce42ff92ff39b$var$WeakRefCtor ? new $490ce42ff92ff39b$var$WeakRefCtor(el) : el);
    return ref;
  }
  function $490ce42ff92ff39b$export$792dfd553abe8e9a(ref) {
    const entry = $490ce42ff92ff39b$var$refToElement.get(ref);
    if (!entry) return null;
    const el = "deref" in entry ? entry.deref() : entry;
    if (!el) {
      $490ce42ff92ff39b$var$refToElement.delete(ref);
      return null;
    }
    if (!el.isConnected) {
      $490ce42ff92ff39b$var$refToElement.delete(ref);
      return null;
    }
    return el;
  }
  function $490ce42ff92ff39b$export$5174ac1454ce16bc(el) {
    return $490ce42ff92ff39b$var$refMap.get(el) ?? null;
  }
  var $490ce42ff92ff39b$var$EXCLUDED_TAGS = /* @__PURE__ */ new Set([
    "script",
    "style",
    "link",
    "meta",
    "noscript",
    "template"
  ]);
  function $490ce42ff92ff39b$var$isExcluded(el) {
    if ($490ce42ff92ff39b$var$EXCLUDED_TAGS.has(el.tagName.toLowerCase())) return true;
    if (el.getAttribute("aria-hidden") === "true") return true;
    if (el.hasAttribute("data-a11y-exclude")) return true;
    if (el.hidden) return true;
    if (el instanceof HTMLElement && el.offsetParent === null && el.tagName !== "BODY") {
      const style = window.getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden") return true;
    }
    return false;
  }
  var $490ce42ff92ff39b$var$INTERACTIVE_ROLES = /* @__PURE__ */ new Set([
    "button",
    "link",
    "checkbox",
    "radio",
    "textbox",
    "combobox",
    "switch",
    "menuitem",
    "tab"
  ]);
  var $490ce42ff92ff39b$var$LEAF_ROLES = /* @__PURE__ */ new Set([
    ...$490ce42ff92ff39b$var$INTERACTIVE_ROLES,
    "heading",
    "img"
  ]);
  function $490ce42ff92ff39b$var$hasAccessibleName(el) {
    if (el.hasAttribute("aria-label")) return true;
    if (el.hasAttribute("aria-labelledby")) return true;
    if ((el.textContent ?? "").trim().length > 0) return true;
    return false;
  }
  function $490ce42ff92ff39b$var$getRole(el) {
    const explicit = el.getAttribute("role");
    if (explicit) return explicit;
    const tag = el.tagName.toLowerCase();
    switch (tag) {
      case "main":
      case "nav":
      case "header":
      case "aside":
      case "footer":
        return tag;
      case "article":
      case "section":
        return $490ce42ff92ff39b$var$hasAccessibleName(el) ? "region" : null;
      case "h1":
      case "h2":
      case "h3":
      case "h4":
      case "h5":
      case "h6":
        return "heading";
      case "a":
        return el.hasAttribute("href") ? "link" : null;
      case "button":
        return "button";
      case "input": {
        const type = el.type;
        if (type === "checkbox") return "checkbox";
        if (type === "radio") return "radio";
        if (type === "submit" || type === "button" || type === "reset") return "button";
        if (type === "hidden") return null;
        return "textbox";
      }
      case "select":
        return "combobox";
      case "textarea":
        return "textbox";
      case "label":
        return null;
      // consumed by its associated input
      case "img":
        return el.getAttribute("alt") !== null ? "img" : null;
      case "p":
        return "paragraph";
      case "ul":
      case "ol":
        return "list";
      case "li":
        return "listitem";
      case "table":
        return "table";
      case "tr":
        return "row";
      case "th":
        return "columnheader";
      case "td":
        return "cell";
      default:
        if (el.hasAttribute("aria-label") || el.hasAttribute("aria-labelledby") || el.hasAttribute("tabindex")) return "generic";
        return null;
    }
  }
  function $490ce42ff92ff39b$var$collapseWhitespace(s) {
    return s.replace(/\s+/g, " ").trim();
  }
  function $490ce42ff92ff39b$var$truncate(s, max = $490ce42ff92ff39b$var$NAME_MAX) {
    const collapsed = $490ce42ff92ff39b$var$collapseWhitespace(s);
    if (collapsed.length <= max) return collapsed;
    return collapsed.slice(0, max - 1) + "\u2026";
  }
  function $490ce42ff92ff39b$var$resolveLabelledBy(el) {
    const ids = el.getAttribute("aria-labelledby");
    if (!ids) return void 0;
    const parts = [];
    for (const id of ids.split(/\s+/)) {
      if (!id) continue;
      const target = el.ownerDocument.getElementById(id);
      if (target) parts.push($490ce42ff92ff39b$var$collectAccessibleText(target));
    }
    const joined = parts.filter(Boolean).join(" ");
    return joined || void 0;
  }
  function $490ce42ff92ff39b$var$collectAccessibleText(el) {
    const parts = [];
    for (let i = 0; i < el.childNodes.length; i++) {
      const child = el.childNodes[i];
      if (child.nodeType === 3) {
        const t = (child.textContent ?? "").trim();
        if (t) parts.push(t);
      } else if (child.nodeType === 1) {
        const childEl = child;
        if ($490ce42ff92ff39b$var$EXCLUDED_TAGS.has(childEl.tagName.toLowerCase())) continue;
        if (childEl.getAttribute("aria-hidden") === "true") continue;
        const sub = $490ce42ff92ff39b$var$collectAccessibleText(childEl);
        if (sub) parts.push(sub);
      }
    }
    return parts.join(" ").replace(/\s+/g, " ").trim();
  }
  function $490ce42ff92ff39b$var$getName(el, role) {
    const ariaLabel = el.getAttribute("aria-label");
    if (ariaLabel) return $490ce42ff92ff39b$var$truncate(ariaLabel);
    const labelled = $490ce42ff92ff39b$var$resolveLabelledBy(el);
    if (labelled) return $490ce42ff92ff39b$var$truncate(labelled);
    const tag = el.tagName.toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") {
      const id = el.getAttribute("id");
      if (id) {
        const labels = el.ownerDocument.getElementsByTagName("label");
        for (let i = 0; i < labels.length; i++) {
          if (labels[i].htmlFor === id && labels[i].textContent) return $490ce42ff92ff39b$var$truncate(labels[i].textContent ?? "");
        }
      }
      const wrappingLabel = el.closest("label");
      if (wrappingLabel?.textContent) return $490ce42ff92ff39b$var$truncate(wrappingLabel.textContent);
      const placeholder = el.getAttribute("placeholder");
      if (placeholder) return $490ce42ff92ff39b$var$truncate(placeholder);
      return void 0;
    }
    if (tag === "img") {
      const alt = el.getAttribute("alt");
      return alt ? $490ce42ff92ff39b$var$truncate(alt) : void 0;
    }
    if ($490ce42ff92ff39b$var$LEAF_ROLES.has(role) || role === "paragraph") {
      const text = $490ce42ff92ff39b$var$collectAccessibleText(el);
      return text ? $490ce42ff92ff39b$var$truncate(text) : void 0;
    }
    return void 0;
  }
  function $490ce42ff92ff39b$var$getValue(el) {
    if (el instanceof HTMLInputElement) {
      if (el.type === "password") return void 0;
      if (el.type === "checkbox" || el.type === "radio" || el.type === "hidden") return void 0;
      return el.value || void 0;
    }
    if (el instanceof HTMLTextAreaElement) return el.value || void 0;
    if (el instanceof HTMLSelectElement) {
      const selected = el.selectedOptions[0];
      const text = selected?.text?.trim();
      if (text) return text;
      return el.value || void 0;
    }
    return void 0;
  }
  function $490ce42ff92ff39b$var$getState(el) {
    const state = [];
    if (el.ownerDocument.activeElement === el) state.push("focused");
    if (el.getAttribute("aria-expanded") === "true") state.push("expanded");
    if (el.getAttribute("aria-selected") === "true") state.push("selected");
    if (el.hasAttribute("disabled") || el.getAttribute("aria-disabled") === "true") state.push("disabled");
    const ariaChecked = el.getAttribute("aria-checked");
    if (ariaChecked === "true") state.push("checked");
    if (el instanceof HTMLInputElement) {
      if ((el.type === "checkbox" || el.type === "radio") && el.checked) {
        if (!state.includes("checked")) state.push("checked");
      }
    }
    return state;
  }
  function $490ce42ff92ff39b$var$isOffscreen(el) {
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return true;
    const viewportWidth = window.innerWidth || document.documentElement.clientWidth;
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    if (rect.bottom <= 0) return true;
    if (rect.top >= viewportHeight) return true;
    if (rect.right <= 0) return true;
    if (rect.left >= viewportWidth) return true;
    return false;
  }
  function $490ce42ff92ff39b$var$getLevel(el, role) {
    if (role !== "heading") return void 0;
    const tag = el.tagName.toLowerCase();
    const m = tag.match(/^h([1-6])$/);
    if (m) return parseInt(m[1], 10);
    const aria = el.getAttribute("aria-level");
    if (aria) {
      const parsed = parseInt(aria, 10);
      if (!Number.isNaN(parsed)) return parsed;
    }
    return void 0;
  }
  function $490ce42ff92ff39b$var$getAriaIntAttr(el, name) {
    const raw = el.getAttribute(name);
    if (!raw) return void 0;
    const parsed = parseInt(raw, 10);
    if (Number.isNaN(parsed) || parsed < 0) return void 0;
    return parsed;
  }
  function $490ce42ff92ff39b$var$walk(el, depth, budget, opts, inheritSkipTextNodes = false) {
    if ($490ce42ff92ff39b$var$isExcluded(el)) return [];
    if (budget.count >= $490ce42ff92ff39b$var$MAX_NODES) return [];
    if (depth > $490ce42ff92ff39b$var$MAX_DEPTH) {
      budget.count++;
      return [
        {
          ref: $490ce42ff92ff39b$var$getRef(el),
          role: "ellipsis",
          name: "<truncated: max depth>"
        }
      ];
    }
    const role = $490ce42ff92ff39b$var$getRole(el);
    if (role === null)
      return $490ce42ff92ff39b$var$walkChildren(el, depth, budget, opts, {
        skipTextNodes: inheritSkipTextNodes
      });
    budget.count++;
    const node = {
      ref: $490ce42ff92ff39b$var$getRef(el),
      role
    };
    const name = $490ce42ff92ff39b$var$getName(el, role);
    if (name) node.name = name;
    const value = $490ce42ff92ff39b$var$getValue(el);
    if (value !== void 0) node.value = value;
    const state = $490ce42ff92ff39b$var$getState(el);
    if (opts.trackViewport && $490ce42ff92ff39b$var$isOffscreen(el)) state.push("offscreen");
    if (state.length) node.state = state;
    const level = $490ce42ff92ff39b$var$getLevel(el, role);
    if (level !== void 0) node.level = level;
    const colcount = $490ce42ff92ff39b$var$getAriaIntAttr(el, "aria-colcount");
    if (colcount !== void 0) node.colcount = colcount;
    const rowcount = $490ce42ff92ff39b$var$getAriaIntAttr(el, "aria-rowcount");
    if (rowcount !== void 0) node.rowcount = rowcount;
    if (!$490ce42ff92ff39b$var$LEAF_ROLES.has(role)) {
      const skipTextNodes = role === "paragraph";
      const children = $490ce42ff92ff39b$var$walkChildren(el, depth + 1, budget, opts, {
        skipTextNodes
      });
      if (children.length > 0) {
        if (children.length > $490ce42ff92ff39b$var$MAX_CHILDREN_PER_NODE) {
          const kept = children.slice(0, $490ce42ff92ff39b$var$MAX_CHILDREN_PER_NODE);
          kept.push({
            ref: `${node.ref}.more`,
            role: "ellipsis",
            name: `${children.length - $490ce42ff92ff39b$var$MAX_CHILDREN_PER_NODE} more`
          });
          node.children = kept;
        } else node.children = children;
      }
    } else if (el instanceof HTMLSelectElement) {
      const options = $490ce42ff92ff39b$var$collectSelectOptions(el, budget, node.ref);
      if (options.length > 0) node.children = options;
    }
    return [
      node
    ];
  }
  function $490ce42ff92ff39b$var$collectSelectOptions(select, budget, parentRef) {
    const out = [];
    const all = select.options;
    let emitted = 0;
    for (let i = 0; i < all.length; i++) {
      if (budget.count >= $490ce42ff92ff39b$var$MAX_NODES) break;
      const opt = all[i];
      if (opt.hidden) continue;
      if (opt.getAttribute("aria-hidden") === "true") continue;
      if (emitted >= $490ce42ff92ff39b$var$MAX_SELECT_OPTIONS) {
        budget.count++;
        out.push({
          ref: `${parentRef}.more`,
          role: "ellipsis",
          name: `${all.length - emitted} more`
        });
        break;
      }
      budget.count++;
      emitted++;
      const text = (opt.text || opt.value || "").trim();
      const optNode = {
        ref: $490ce42ff92ff39b$var$getRef(opt),
        role: "option",
        name: $490ce42ff92ff39b$var$truncate(text)
      };
      const state = [];
      if (opt.selected) state.push("selected");
      if (opt.disabled) state.push("disabled");
      if (state.length) optNode.state = state;
      out.push(optNode);
    }
    return out;
  }
  function $490ce42ff92ff39b$var$walkChildren(el, depth, budget, opts, childOpts = {}) {
    const out = [];
    for (let i = 0; i < el.childNodes.length; i++) {
      const child = el.childNodes[i];
      if (child.nodeType === 3) {
        if (childOpts.skipTextNodes) continue;
        const text = $490ce42ff92ff39b$var$collapseWhitespace(child.textContent ?? "");
        if (text) {
          if (budget.count >= $490ce42ff92ff39b$var$MAX_NODES) break;
          budget.count++;
          out.push({
            ref: "",
            role: "text",
            name: $490ce42ff92ff39b$var$truncate(text)
          });
        }
      } else if (child.nodeType === 1) {
        const nodes = $490ce42ff92ff39b$var$walk(child, depth, budget, opts, childOpts.skipTextNodes);
        for (const n of nodes) out.push(n);
        if (budget.count >= $490ce42ff92ff39b$var$MAX_NODES) break;
      }
    }
    return out;
  }
  function $490ce42ff92ff39b$var$findRefBearingAncestor(start) {
    let el = start;
    while (el) {
      if (el.getAttribute("aria-hidden") === "true" || el.hasAttribute("data-a11y-exclude")) return null;
      if ($490ce42ff92ff39b$var$refMap.has(el)) return el;
      el = el.parentElement;
    }
    return null;
  }
  function $490ce42ff92ff39b$var$clampSelectionText(text) {
    if (text.length <= $490ce42ff92ff39b$var$SELECTION_TEXT_MAX) return text;
    return text.slice(0, $490ce42ff92ff39b$var$SELECTION_TEXT_MAX - 1) + "\u2026";
  }
  function $490ce42ff92ff39b$export$e702c6c416f7c8de() {
    if (typeof document === "undefined") return null;
    const active = document.activeElement;
    if (active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement) {
      const start = active.selectionStart;
      const end = active.selectionEnd;
      if (start !== null && end !== null && start !== end) {
        const ref2 = $490ce42ff92ff39b$var$refMap.get(active);
        if (!ref2) return null;
        const text2 = active.value.slice(start, end);
        if (!text2) return null;
        return {
          ref: ref2,
          text: $490ce42ff92ff39b$var$clampSelectionText(text2),
          start_offset: start,
          end_offset: end
        };
      }
    }
    const sel = document.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return null;
    const text = sel.toString();
    if (!text) return null;
    const range = sel.getRangeAt(0);
    let common = range.commonAncestorContainer;
    while (common && common.nodeType !== 1) common = common.parentNode;
    const anchor = $490ce42ff92ff39b$var$findRefBearingAncestor(common);
    if (!anchor) return null;
    const ref = $490ce42ff92ff39b$var$refMap.get(anchor);
    if (!ref) return null;
    return {
      ref,
      text: $490ce42ff92ff39b$var$clampSelectionText(text)
    };
  }
  function $490ce42ff92ff39b$export$326b5f56ac5b6149(root, options = {}) {
    const el = root ?? (typeof document !== "undefined" ? document.body : null);
    if (!el) return {
      root: {
        ref: "e0",
        role: "generic"
      },
      captured_at: Date.now()
    };
    const opts = {
      trackViewport: options.trackViewport ?? true
    };
    const budget = {
      count: 0
    };
    const children = $490ce42ff92ff39b$var$walkChildren(el, 0, budget, opts);
    const selection = $490ce42ff92ff39b$export$e702c6c416f7c8de();
    return {
      root: {
        ref: $490ce42ff92ff39b$var$getRef(el),
        role: "generic",
        ...children.length > 0 ? {
          children
        } : {}
      },
      captured_at: Date.now(),
      ...selection ? {
        selection
      } : {}
    };
  }
  var $4a4f32f44a93ea38$export$d1b25383c8328718 = class {
    constructor(emitSnapshot, options = {}) {
      this.running = false;
      this.emitSnapshot = emitSnapshot;
      this.debounceMs = options.debounceMs ?? 300;
      this.trackViewport = options.trackViewport ?? true;
      this.logSnapshots = options.logSnapshots ?? false;
    }
    /**
     * Begin streaming. Safe to call multiple times; subsequent calls
     * are no-ops until `stop()` runs.
     */
    start() {
      if (this.running) return;
      if (typeof document === "undefined") return;
      this.running = true;
      this.schedule();
      this.observer = new MutationObserver(() => this.schedule());
      this.observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: [
          "role",
          "aria-label",
          "aria-labelledby",
          "aria-expanded",
          "aria-selected",
          "aria-checked",
          "aria-disabled",
          "aria-level",
          "aria-hidden",
          "aria-colcount",
          "aria-rowcount",
          "data-a11y-exclude",
          "disabled",
          "hidden",
          "tabindex",
          "href"
        ]
      });
      this.focusHandler = () => this.schedule();
      document.addEventListener("focusin", this.focusHandler);
      document.addEventListener("focusout", this.focusHandler);
      this.scrollEndHandler = () => this.schedule();
      window.addEventListener("scrollend", this.scrollEndHandler, {
        capture: true
      });
      this.resizeHandler = () => this.schedule();
      window.addEventListener("resize", this.resizeHandler);
      this.visibilityHandler = () => {
        if (document.visibilityState === "visible") this.schedule();
      };
      document.addEventListener("visibilitychange", this.visibilityHandler);
      this.selectionHandler = () => this.schedule();
      document.addEventListener("selectionchange", this.selectionHandler);
      this.formHandler = () => this.schedule();
      document.addEventListener("input", this.formHandler, {
        capture: true
      });
      document.addEventListener("change", this.formHandler, {
        capture: true
      });
    }
    /** Stop streaming. Safe to call before `start()` or multiple times. */
    stop() {
      if (!this.running) return;
      this.running = false;
      if (this.timer !== void 0) {
        clearTimeout(this.timer);
        this.timer = void 0;
      }
      if (this.observer) {
        this.observer.disconnect();
        this.observer = void 0;
      }
      if (typeof document !== "undefined") {
        if (this.focusHandler) {
          document.removeEventListener("focusin", this.focusHandler);
          document.removeEventListener("focusout", this.focusHandler);
        }
        if (this.visibilityHandler) document.removeEventListener("visibilitychange", this.visibilityHandler);
        if (this.selectionHandler) document.removeEventListener("selectionchange", this.selectionHandler);
        if (this.formHandler) {
          document.removeEventListener("input", this.formHandler, {
            capture: true
          });
          document.removeEventListener("change", this.formHandler, {
            capture: true
          });
        }
      }
      if (typeof window !== "undefined") {
        if (this.scrollEndHandler) window.removeEventListener("scrollend", this.scrollEndHandler, {
          capture: true
        });
        if (this.resizeHandler) window.removeEventListener("resize", this.resizeHandler);
      }
      this.focusHandler = void 0;
      this.scrollEndHandler = void 0;
      this.resizeHandler = void 0;
      this.visibilityHandler = void 0;
      this.selectionHandler = void 0;
      this.formHandler = void 0;
    }
    schedule() {
      if (!this.running) return;
      if (this.timer !== void 0) clearTimeout(this.timer);
      this.timer = setTimeout(() => this.emit(), this.debounceMs);
    }
    emit() {
      this.timer = void 0;
      if (!this.running) return;
      try {
        const snapshot = (0, $490ce42ff92ff39b$export$326b5f56ac5b6149)(void 0, {
          trackViewport: this.trackViewport
        });
        this.emitSnapshot(snapshot);
        if (this.logSnapshots) {
          const nodeCount = $4a4f32f44a93ea38$var$countNodes(snapshot.root);
          const estTokens = Math.round(JSON.stringify(snapshot).length / 4);
          console.groupCollapsed(`[A11ySnapshotStreamer] emit: ${nodeCount} nodes, ~${estTokens} tokens`);
          console.log("snapshot:", snapshot);
          console.groupEnd();
        }
      } catch {
      }
    }
  };
  function $4a4f32f44a93ea38$var$countNodes(node) {
    let count = 1;
    const kids = node.children;
    if (kids) for (const child of kids) count += $4a4f32f44a93ea38$var$countNodes(child);
    return count;
  }
  var $364c127d152b1085$exports = {};
  $parcel$export($364c127d152b1085$exports, "PipecatClient", () => $364c127d152b1085$export$8f7f86a77535f7a3);
  var $e3bad9cc25e327f7$exports = {};
  $e3bad9cc25e327f7$exports = JSON.parse('{"name":"@pipecat-ai/client-js","version":"1.20.0","license":"BSD-2-Clause","main":"dist/index.js","module":"dist/index.module.js","types":"dist/index.d.ts","source":"index.ts","repository":{"type":"git","url":"git+https://github.com/pipecat-ai/pipecat-client-web.git"},"exports":{".":{"types":"./dist/index.d.ts","import":"./dist/index.module.js","require":"./dist/index.js"}},"files":["dist","package.json","README.md"],"scripts":{"build":"jest --silent --passWithNoTests && parcel build --no-cache","dev":"parcel watch","lint":"eslint . --report-unused-disable-directives --max-warnings 0","test":"jest","typecheck":"tsc --noEmit -p tsconfig.typecheck.json","rtvi:sync":"node scripts/rtvi-protocol.mjs sync","rtvi:generate":"node scripts/rtvi-protocol.mjs generate"},"jest":{"preset":"ts-jest","testEnvironment":"jsdom","setupFilesAfterEnv":["<rootDir>/tests/jest.setup.ts"]},"devDependencies":{"@jest/globals":"^30.5.2","@types/clone-deep":"^4.0.4","@types/jest":"^30.0.0","@typescript-eslint/eslint-plugin":"^8.75.0","@typescript-eslint/parser":"^8.75.0","ajv":"8.20.0","eslint":"^9.11.1","eslint-config-prettier":"^9.1.0","eslint-plugin-simple-import-sort":"^12.1.1","jest":"^30.5.2","jest-environment-jsdom":"^30.5.2","json-schema-to-typescript":"15.0.4","prettier":"3.10.1","ts-jest":"^29.4.14","whatwg-fetch":"^3.6.20"},"dependencies":{"@types/events":"^3.0.3","bowser":"^2.11.0","clone-deep":"^4.0.1","events":"^3.3.0","typed-emitter":"^2.1.0","uuid":"^11.1.1"}}');
  var $fc3f408bb0b1f921$exports = {};
  $parcel$export($fc3f408bb0b1f921$exports, "findElementByRef", () => $490ce42ff92ff39b$export$792dfd553abe8e9a);
  $parcel$export($fc3f408bb0b1f921$exports, "findRefForElement", () => $490ce42ff92ff39b$export$5174ac1454ce16bc);
  $parcel$export($fc3f408bb0b1f921$exports, "serializeSelection", () => $490ce42ff92ff39b$export$e702c6c416f7c8de);
  $parcel$export($fc3f408bb0b1f921$exports, "snapshotDocument", () => $490ce42ff92ff39b$export$326b5f56ac5b6149);
  var $6396333126da0e76$exports = {};
  $parcel$export($6396333126da0e76$exports, "TransportStateEnum", () => $6396333126da0e76$export$8f2038d3679a1d9b);
  var $6396333126da0e76$export$8f2038d3679a1d9b;
  (function(TransportStateEnum) {
    TransportStateEnum["DISCONNECTED"] = "disconnected";
    TransportStateEnum["INITIALIZING"] = "initializing";
    TransportStateEnum["INITIALIZED"] = "initialized";
    TransportStateEnum["AUTHENTICATING"] = "authenticating";
    TransportStateEnum["AUTHENTICATED"] = "authenticated";
    TransportStateEnum["CONNECTING"] = "connecting";
    TransportStateEnum["CONNECTED"] = "connected";
    TransportStateEnum["READY"] = "ready";
    TransportStateEnum["DISCONNECTING"] = "disconnecting";
    TransportStateEnum["ERROR"] = "error";
  })($6396333126da0e76$export$8f2038d3679a1d9b || ($6396333126da0e76$export$8f2038d3679a1d9b = {}));
  var $db6391dc7d757577$exports = {};
  $parcel$export($db6391dc7d757577$exports, "RTVIError", () => $db6391dc7d757577$export$59b4786f333aac02);
  $parcel$export($db6391dc7d757577$exports, "ConnectionTimeoutError", () => $db6391dc7d757577$export$c67992fa684a81a6);
  $parcel$export($db6391dc7d757577$exports, "ConnectionCancelledError", () => $db6391dc7d757577$export$72ae9f3e8aa34f5b);
  $parcel$export($db6391dc7d757577$exports, "StartBotError", () => $db6391dc7d757577$export$e7544ab812238a61);
  $parcel$export($db6391dc7d757577$exports, "TransportStartError", () => $db6391dc7d757577$export$e0624a511a2c4e9);
  $parcel$export($db6391dc7d757577$exports, "InvalidTransportParamsError", () => $db6391dc7d757577$export$b6ce555ea7f95fba);
  $parcel$export($db6391dc7d757577$exports, "BotNotReadyError", () => $db6391dc7d757577$export$885fb96b850e8fbb);
  $parcel$export($db6391dc7d757577$exports, "BotAlreadyStartedError", () => $db6391dc7d757577$export$cc240eab14fa4f50);
  $parcel$export($db6391dc7d757577$exports, "UnsupportedFeatureError", () => $db6391dc7d757577$export$bd0820eb8444fcd9);
  $parcel$export($db6391dc7d757577$exports, "MessageTooLargeError", () => $db6391dc7d757577$export$78e1011ee1942cf6);
  $parcel$export($db6391dc7d757577$exports, "DeviceError", () => $db6391dc7d757577$export$64c9f614187c1e59);
  var $db6391dc7d757577$export$59b4786f333aac02 = class extends Error {
    constructor(message, status) {
      super(message);
      this.status = status;
    }
  };
  var $db6391dc7d757577$export$c67992fa684a81a6 = class extends $db6391dc7d757577$export$59b4786f333aac02 {
    constructor(message) {
      super(message ?? "Bot did not enter ready state within the specified timeout period.");
    }
  };
  var $db6391dc7d757577$export$72ae9f3e8aa34f5b = class extends $db6391dc7d757577$export$59b4786f333aac02 {
    constructor(message) {
      super(message ?? "disconnect() was called before the bot was ready.");
    }
  };
  var $db6391dc7d757577$export$e7544ab812238a61 = class extends $db6391dc7d757577$export$59b4786f333aac02 {
    constructor(message, status) {
      super(message ?? `Failed to connect / invalid auth bundle from base url`, status ?? 500);
      this.error = "invalid-request-error";
    }
  };
  var $db6391dc7d757577$export$e0624a511a2c4e9 = class extends $db6391dc7d757577$export$59b4786f333aac02 {
    constructor(message) {
      super(message ?? "Unable to connect to transport");
    }
  };
  var $db6391dc7d757577$export$b6ce555ea7f95fba = class extends $db6391dc7d757577$export$59b4786f333aac02 {
    constructor(message) {
      super(message ?? "Invalid transport connection parameters");
    }
  };
  var $db6391dc7d757577$export$885fb96b850e8fbb = class extends $db6391dc7d757577$export$59b4786f333aac02 {
    constructor(message) {
      super(message ?? "Attempt to call action on transport when not in 'ready' state.");
    }
  };
  var $db6391dc7d757577$export$cc240eab14fa4f50 = class extends $db6391dc7d757577$export$59b4786f333aac02 {
    constructor(message) {
      super(message ?? "Pipecat client has already been started. Please call disconnect() before starting again.");
    }
  };
  var $db6391dc7d757577$export$bd0820eb8444fcd9 = class extends $db6391dc7d757577$export$59b4786f333aac02 {
    constructor(feature, source, message) {
      let msg = `${feature} not supported${message ? `: ${message}` : ""}`;
      if (source) msg = `${source} does not support ${feature}${message ? `: ${message}` : ""}`;
      super(msg);
      this.feature = feature;
    }
  };
  var $db6391dc7d757577$export$78e1011ee1942cf6 = class extends $db6391dc7d757577$export$59b4786f333aac02 {
    constructor(message) {
      super(message ?? "Message size exceeds the maximum allowed limit for transport.");
    }
  };
  var $db6391dc7d757577$export$64c9f614187c1e59 = class extends $db6391dc7d757577$export$59b4786f333aac02 {
    constructor(devices, type, message, details) {
      super(message ?? `Device error for ${devices.join(", ")}: ${type}`);
      this.devices = devices;
      this.type = type;
      this.details = details;
    }
  };
  var $c1b4da4af54f4fa1$exports = {};
  $parcel$export($c1b4da4af54f4fa1$exports, "RTVIEvent", () => $c1b4da4af54f4fa1$export$6b4624d233c61fcb);
  var $c1b4da4af54f4fa1$export$6b4624d233c61fcb;
  (function(RTVIEvent) {
    RTVIEvent["Connected"] = "connected";
    RTVIEvent["Disconnected"] = "disconnected";
    RTVIEvent["TransportStateChanged"] = "transportStateChanged";
    RTVIEvent["BotStarted"] = "botStarted";
    RTVIEvent["BotConnected"] = "botConnected";
    RTVIEvent["BotReady"] = "botReady";
    RTVIEvent["BotDisconnected"] = "botDisconnected";
    RTVIEvent["Error"] = "error";
    RTVIEvent["ServerMessage"] = "serverMessage";
    RTVIEvent["ServerResponse"] = "serverResponse";
    RTVIEvent["MessageError"] = "messageError";
    RTVIEvent["SystemLog"] = "systemLog";
    RTVIEvent["UICommand"] = "uiCommand";
    RTVIEvent["UIJobGroup"] = "uiJobGroup";
    RTVIEvent["FlowNodeEntered"] = "flowNodeEntered";
    RTVIEvent["Metrics"] = "metrics";
    RTVIEvent["BotStartedSpeaking"] = "botStartedSpeaking";
    RTVIEvent["BotStoppedSpeaking"] = "botStoppedSpeaking";
    RTVIEvent["BotInterrupted"] = "botInterrupted";
    RTVIEvent["UserStartedSpeaking"] = "userStartedSpeaking";
    RTVIEvent["UserStoppedSpeaking"] = "userStoppedSpeaking";
    RTVIEvent["UserMuteStarted"] = "userMuteStarted";
    RTVIEvent["UserMuteStopped"] = "userMuteStopped";
    RTVIEvent["VadUserStartedSpeaking"] = "vadUserStartedSpeaking";
    RTVIEvent["VadUserStoppedSpeaking"] = "vadUserStoppedSpeaking";
    RTVIEvent["ServerUserAudioLevel"] = "serverUserAudioLevel";
    RTVIEvent["ServerBotAudioLevel"] = "serverBotAudioLevel";
    RTVIEvent["UserTranscript"] = "userTranscript";
    RTVIEvent["UserInput"] = "userInput";
    RTVIEvent["BotOutput"] = "botOutput";
    RTVIEvent["BotDeliveryUpdated"] = "botDeliveryUpdated";
    RTVIEvent["BotExpression"] = "botExpression";
    RTVIEvent["BotTranscript"] = "botTranscript";
    RTVIEvent["UserLlmText"] = "userLlmText";
    RTVIEvent["BotLlmText"] = "botLlmText";
    RTVIEvent["BotLlmStarted"] = "botLlmStarted";
    RTVIEvent["BotLlmStopped"] = "botLlmStopped";
    RTVIEvent["BotLlmMarker"] = "botLlmMarker";
    RTVIEvent["LLMFunctionCall"] = "llmFunctionCall";
    RTVIEvent["LLMFunctionCallStarted"] = "llmFunctionCallStarted";
    RTVIEvent["LLMFunctionCallInProgress"] = "llmFunctionCallInProgress";
    RTVIEvent["LLMFunctionCallStopped"] = "llmFunctionCallStopped";
    RTVIEvent["BotLlmSearchResponse"] = "botLlmSearchResponse";
    RTVIEvent["BotTtsText"] = "botTtsText";
    RTVIEvent["BotTtsStarted"] = "botTtsStarted";
    RTVIEvent["BotTtsStopped"] = "botTtsStopped";
    RTVIEvent["SttRawText"] = "sttRawText";
    RTVIEvent["LlmRawText"] = "llmRawText";
    RTVIEvent["TtsRawText"] = "ttsRawText";
    RTVIEvent["ParticipantConnected"] = "participantConnected";
    RTVIEvent["ParticipantLeft"] = "participantLeft";
    RTVIEvent["TrackStarted"] = "trackStarted";
    RTVIEvent["TrackStopped"] = "trackStopped";
    RTVIEvent["ScreenTrackStarted"] = "screenTrackStarted";
    RTVIEvent["ScreenTrackStopped"] = "screenTrackStopped";
    RTVIEvent["ScreenShareError"] = "screenShareError";
    RTVIEvent["ClientUserAudioLevel"] = "clientUserAudioLevel";
    RTVIEvent["ClientBotAudioLevel"] = "clientBotAudioLevel";
    RTVIEvent["LocalAudioLevel"] = "localAudioLevel";
    RTVIEvent["RemoteAudioLevel"] = "remoteAudioLevel";
    RTVIEvent["AvailableCamsUpdated"] = "availableCamsUpdated";
    RTVIEvent["AvailableMicsUpdated"] = "availableMicsUpdated";
    RTVIEvent["AvailableSpeakersUpdated"] = "availableSpeakersUpdated";
    RTVIEvent["CamUpdated"] = "camUpdated";
    RTVIEvent["MicUpdated"] = "micUpdated";
    RTVIEvent["SpeakerUpdated"] = "speakerUpdated";
    RTVIEvent["DeviceError"] = "deviceError";
    RTVIEvent["MediaStateUpdated"] = "mediaStateUpdated";
    RTVIEvent["MediaSupportUpdated"] = "mediaSupportUpdated";
    RTVIEvent["UnsupportedFeature"] = "unsupportedFeature";
  })($c1b4da4af54f4fa1$export$6b4624d233c61fcb || ($c1b4da4af54f4fa1$export$6b4624d233c61fcb = {}));
  var $c0d10c4690969999$exports = {};
  $parcel$export($c0d10c4690969999$exports, "RTVI_PROTOCOL_VERSION", () => $c0d10c4690969999$export$7bdaf0e0d661a8f5);
  $parcel$export($c0d10c4690969999$exports, "RTVI_MESSAGE_LABEL", () => $c0d10c4690969999$export$882b13c7fda338f5);
  $parcel$export($c0d10c4690969999$exports, "RTVIMessageType", () => $c0d10c4690969999$export$38b3db05cbf0e240);
  $parcel$export($c0d10c4690969999$exports, "BotOutputType", () => $c0d10c4690969999$export$f4155fe65a9ed99f);
  $parcel$export($c0d10c4690969999$exports, "TextType", () => $c0d10c4690969999$export$a61816c1105a5bb3);
  $parcel$export($c0d10c4690969999$exports, "AggregationType", () => $c0d10c4690969999$export$fa4739a8a27f18c0);
  $parcel$export($c0d10c4690969999$exports, "BotExpressionKind", () => $c0d10c4690969999$export$8b57e057b8065e23);
  $parcel$export($c0d10c4690969999$exports, "MimeTypeMapping", () => $c0d10c4690969999$export$bd91f890380b07f1);
  $parcel$export($c0d10c4690969999$exports, "setAboutClient", () => $c0d10c4690969999$export$e4036f9b8ddb7379);
  $parcel$export($c0d10c4690969999$exports, "getAboutClient", () => $c0d10c4690969999$export$7ef07f42a5f6c00a);
  $parcel$export($c0d10c4690969999$exports, "RTVIMessage", () => $c0d10c4690969999$export$69aa9ab0334b212);
  var $c0d10c4690969999$export$7bdaf0e0d661a8f5 = "2.5.0";
  var $c0d10c4690969999$export$882b13c7fda338f5 = "rtvi-ai";
  var $c0d10c4690969999$export$38b3db05cbf0e240;
  (function(RTVIMessageType) {
    RTVIMessageType["CLIENT_READY"] = "client-ready";
    RTVIMessageType["DISCONNECT_BOT"] = "disconnect-bot";
    RTVIMessageType["CLIENT_MESSAGE"] = "client-message";
    RTVIMessageType["SEND_TEXT"] = "send-text";
    RTVIMessageType["SEND_FILE"] = "send-file";
    RTVIMessageType["DTMF"] = "dtmf";
    RTVIMessageType["UI_EVENT"] = "ui-event";
    RTVIMessageType["UI_SNAPSHOT"] = "ui-snapshot";
    RTVIMessageType["UI_CANCEL_JOB_GROUP"] = "ui-cancel-job-group";
    RTVIMessageType["APPEND_TO_CONTEXT"] = "append-to-context";
    RTVIMessageType["BOT_READY"] = "bot-ready";
    RTVIMessageType["ERROR"] = "error";
    RTVIMessageType["METRICS"] = "metrics";
    RTVIMessageType["SERVER_MESSAGE"] = "server-message";
    RTVIMessageType["SERVER_RESPONSE"] = "server-response";
    RTVIMessageType["ERROR_RESPONSE"] = "error-response";
    RTVIMessageType["SYSTEM_LOG"] = "system-log";
    RTVIMessageType["APPEND_TO_CONTEXT_RESULT"] = "append-to-context-result";
    RTVIMessageType["UI_COMMAND"] = "ui-command";
    RTVIMessageType["UI_JOB_GROUP"] = "ui-job-group";
    RTVIMessageType["FLOW_NODE_ENTERED"] = "flow-node-entered";
    RTVIMessageType["USER_STARTED_SPEAKING"] = "user-started-speaking";
    RTVIMessageType["USER_STOPPED_SPEAKING"] = "user-stopped-speaking";
    RTVIMessageType["BOT_STARTED_SPEAKING"] = "bot-started-speaking";
    RTVIMessageType["BOT_STOPPED_SPEAKING"] = "bot-stopped-speaking";
    RTVIMessageType["BOT_INTERRUPTED"] = "bot-interrupted";
    RTVIMessageType["USER_MUTE_STARTED"] = "user-mute-started";
    RTVIMessageType["USER_MUTE_STOPPED"] = "user-mute-stopped";
    RTVIMessageType["VAD_USER_STARTED_SPEAKING"] = "vad-user-started-speaking";
    RTVIMessageType["VAD_USER_STOPPED_SPEAKING"] = "vad-user-stopped-speaking";
    RTVIMessageType["USER_AUDIO_LEVEL"] = "user-audio-level";
    RTVIMessageType["BOT_AUDIO_LEVEL"] = "bot-audio-level";
    RTVIMessageType["USER_TRANSCRIPTION"] = "user-transcription";
    RTVIMessageType["USER_INPUT"] = "user-input";
    RTVIMessageType["BOT_OUTPUT"] = "bot-output";
    RTVIMessageType["BOT_TRANSCRIPTION"] = "bot-transcription";
    RTVIMessageType["USER_LLM_TEXT"] = "user-llm-text";
    RTVIMessageType["BOT_LLM_TEXT"] = "bot-llm-text";
    RTVIMessageType["BOT_LLM_STARTED"] = "bot-llm-started";
    RTVIMessageType["BOT_LLM_STOPPED"] = "bot-llm-stopped";
    RTVIMessageType["BOT_LLM_MARKER"] = "bot-llm-marker";
    RTVIMessageType["LLM_FUNCTION_CALL"] = "llm-function-call";
    RTVIMessageType["LLM_FUNCTION_CALL_STARTED"] = "llm-function-call-started";
    RTVIMessageType["LLM_FUNCTION_CALL_IN_PROGRESS"] = "llm-function-call-in-progress";
    RTVIMessageType["LLM_FUNCTION_CALL_STOPPED"] = "llm-function-call-stopped";
    RTVIMessageType["LLM_FUNCTION_CALL_RESULT"] = "llm-function-call-result";
    RTVIMessageType["BOT_LLM_SEARCH_RESPONSE"] = "bot-llm-search-response";
    RTVIMessageType["BOT_TTS_TEXT"] = "bot-tts-text";
    RTVIMessageType["BOT_TTS_STARTED"] = "bot-tts-started";
    RTVIMessageType["BOT_TTS_STOPPED"] = "bot-tts-stopped";
    RTVIMessageType["STT_RAW_TEXT"] = "stt-raw-text";
    RTVIMessageType["LLM_RAW_TEXT"] = "llm-raw-text";
    RTVIMessageType["TTS_RAW_TEXT"] = "tts-raw-text";
  })($c0d10c4690969999$export$38b3db05cbf0e240 || ($c0d10c4690969999$export$38b3db05cbf0e240 = {}));
  var $c0d10c4690969999$export$f4155fe65a9ed99f;
  (function(BotOutputType) {
    BotOutputType["BACKCHANNEL"] = "backchannel";
    BotOutputType["EXPRESSION_SOUND"] = "expression_sound";
    BotOutputType["EXPRESSION_PAUSE"] = "expression_pause";
    BotOutputType["SENTENCE"] = "sentence";
    BotOutputType["TOKEN"] = "token";
    BotOutputType["WORD"] = "word";
  })($c0d10c4690969999$export$f4155fe65a9ed99f || ($c0d10c4690969999$export$f4155fe65a9ed99f = {}));
  var $c0d10c4690969999$export$a61816c1105a5bb3 = $c0d10c4690969999$export$f4155fe65a9ed99f;
  var $c0d10c4690969999$export$fa4739a8a27f18c0 = $c0d10c4690969999$export$f4155fe65a9ed99f;
  var $c0d10c4690969999$export$8b57e057b8065e23;
  (function(BotExpressionKind) {
    BotExpressionKind["SOUND"] = "sound";
    BotExpressionKind["PAUSE"] = "pause";
  })($c0d10c4690969999$export$8b57e057b8065e23 || ($c0d10c4690969999$export$8b57e057b8065e23 = {}));
  var $c0d10c4690969999$export$bd91f890380b07f1 = {
    // Images
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    webp: "image/webp",
    gif: "image/gif",
    heic: "image/heic",
    heif: "image/heif",
    // Documents
    pdf: "application/pdf",
    csv: "text/csv",
    txt: "text/plain",
    md: "text/markdown",
    doc: "application/msword",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    xls: "application/vnd.ms-excel",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    json: "application/json",
    html: "text/html",
    css: "text/css",
    javascript: "application/javascript",
    // Media
    mp3: "audio/mpeg",
    wav: "audio/wav",
    ogg: "audio/ogg",
    aac: "audio/aac",
    mp4: "video/mp4",
    webm: "video/webm",
    avi: "video/x-msvideo"
  };
  var $c0d10c4690969999$var$_aboutClient;
  function $c0d10c4690969999$export$e4036f9b8ddb7379(about) {
    if ($c0d10c4690969999$var$_aboutClient) $c0d10c4690969999$var$_aboutClient = {
      ...$c0d10c4690969999$var$_aboutClient,
      ...about
    };
    else
      $c0d10c4690969999$var$_aboutClient = about;
  }
  function $c0d10c4690969999$export$7ef07f42a5f6c00a() {
    return $c0d10c4690969999$var$_aboutClient;
  }
  var $c0d10c4690969999$export$69aa9ab0334b212 = class _$c0d10c4690969999$export$69aa9ab0334b212 {
    constructor(type, data, id) {
      this.label = $c0d10c4690969999$export$882b13c7fda338f5;
      this.type = type;
      this.data = data;
      this.id = id || (0, v4_default)().slice(0, 8);
    }
    // Outbound message types
    static clientReady() {
      return new _$c0d10c4690969999$export$69aa9ab0334b212($c0d10c4690969999$export$38b3db05cbf0e240.CLIENT_READY, {
        version: $c0d10c4690969999$export$7bdaf0e0d661a8f5,
        about: $c0d10c4690969999$var$_aboutClient || {
          library: (0, $e3bad9cc25e327f7$exports.name),
          library_version: (0, $e3bad9cc25e327f7$exports.version)
        }
      });
    }
    static disconnectBot() {
      return new _$c0d10c4690969999$export$69aa9ab0334b212($c0d10c4690969999$export$38b3db05cbf0e240.DISCONNECT_BOT, {});
    }
    static error(message, fatal = false) {
      return new _$c0d10c4690969999$export$69aa9ab0334b212($c0d10c4690969999$export$38b3db05cbf0e240.ERROR, {
        error: message,
        message,
        fatal
      });
    }
  };
  var $8cb304fe1f0e04ef$exports = {};
  $parcel$exportWildcard($fc3f408bb0b1f921$exports, $6396333126da0e76$exports);
  $parcel$exportWildcard($fc3f408bb0b1f921$exports, $db6391dc7d757577$exports);
  $parcel$exportWildcard($fc3f408bb0b1f921$exports, $c1b4da4af54f4fa1$exports);
  $parcel$exportWildcard($fc3f408bb0b1f921$exports, $c0d10c4690969999$exports);
  $parcel$exportWildcard($fc3f408bb0b1f921$exports, $8cb304fe1f0e04ef$exports);
  function $c68ef2498d1a7177$export$f1586721024c4dab(_target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function(...args) {
      if (this.state === "ready") return originalMethod.apply(this, args);
      else throw new (0, $db6391dc7d757577$export$885fb96b850e8fbb)(`Attempt to call ${propertyKey.toString()} when transport not in ready state. Await connect() first.`);
    };
    return descriptor;
  }
  function $c68ef2498d1a7177$export$ebc0d747cf8770bc(_target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    const states = [
      "authenticating",
      "connecting",
      "connected",
      "ready"
    ];
    descriptor.value = function(...args) {
      if (states.includes(this.state)) throw new (0, $db6391dc7d757577$export$cc240eab14fa4f50)(`Attempt to call ${propertyKey.toString()} when client already started. Please call disconnect() before starting again.`);
      else return originalMethod.apply(this, args);
    };
    return descriptor;
  }
  var $769bb602511974a1$exports = {};
  $parcel$export($769bb602511974a1$exports, "MessageDispatcher", () => $769bb602511974a1$export$e9a960646cc432aa);
  var $e0900798b6cc045b$exports = {};
  $parcel$export($e0900798b6cc045b$exports, "LogLevel", () => $e0900798b6cc045b$export$243e62d78d3b544d);
  $parcel$export($e0900798b6cc045b$exports, "logger", () => $e0900798b6cc045b$export$af88d00dbe7f521);
  var $e0900798b6cc045b$export$243e62d78d3b544d;
  (function(LogLevel) {
    LogLevel[LogLevel["NONE"] = 0] = "NONE";
    LogLevel[LogLevel["ERROR"] = 1] = "ERROR";
    LogLevel[LogLevel["WARN"] = 2] = "WARN";
    LogLevel[LogLevel["INFO"] = 3] = "INFO";
    LogLevel[LogLevel["DEBUG"] = 4] = "DEBUG";
  })($e0900798b6cc045b$export$243e62d78d3b544d || ($e0900798b6cc045b$export$243e62d78d3b544d = {}));
  var $e0900798b6cc045b$var$Logger = class _$e0900798b6cc045b$var$Logger {
    constructor() {
      this.level = $e0900798b6cc045b$export$243e62d78d3b544d.DEBUG;
    }
    static getInstance() {
      if (!_$e0900798b6cc045b$var$Logger.instance) _$e0900798b6cc045b$var$Logger.instance = new _$e0900798b6cc045b$var$Logger();
      return _$e0900798b6cc045b$var$Logger.instance;
    }
    setLevel(level) {
      this.level = level;
    }
    debug(...args) {
      if (this.level >= $e0900798b6cc045b$export$243e62d78d3b544d.DEBUG) console.debug(...args);
    }
    info(...args) {
      if (this.level >= $e0900798b6cc045b$export$243e62d78d3b544d.INFO) console.info(...args);
    }
    warn(...args) {
      if (this.level >= $e0900798b6cc045b$export$243e62d78d3b544d.WARN) console.warn(...args);
    }
    error(...args) {
      if (this.level >= $e0900798b6cc045b$export$243e62d78d3b544d.ERROR) console.error(...args);
    }
  };
  var $e0900798b6cc045b$export$af88d00dbe7f521 = $e0900798b6cc045b$var$Logger.getInstance();
  var $769bb602511974a1$export$e9a960646cc432aa = class {
    constructor(sendMethod) {
      this._queue = new Array();
      this._gcInterval = void 0;
      this._queue = [];
      this._sendMethod = sendMethod;
    }
    disconnect() {
      this.clearQueue("Disconnected before response was received");
      clearInterval(this._gcInterval);
      this._gcInterval = void 0;
    }
    dispatch(message_data, type = (0, $c0d10c4690969999$export$38b3db05cbf0e240).CLIENT_MESSAGE, timeout = 1e4) {
      if (!this._gcInterval)
        this._gcInterval = setInterval(() => {
          this._gc();
        }, 2e3);
      const message = new (0, $c0d10c4690969999$export$69aa9ab0334b212)(type, message_data);
      const promise = new Promise((resolve, reject) => {
        this._queue.push({
          message,
          timestamp: Date.now(),
          timeout,
          resolve,
          reject
        });
      });
      (0, $e0900798b6cc045b$export$af88d00dbe7f521).debug("[MessageDispatcher] dispatch", message);
      try {
        this._sendMethod(message);
      } catch (e) {
        this._queue = this._queue.filter((queued) => queued.message !== message);
        (0, $e0900798b6cc045b$export$af88d00dbe7f521).error("[MessageDispatcher] Error sending message", e);
        return Promise.reject(e);
      }
      this._gc();
      return promise;
    }
    clearQueue(reason = "Request cleared before response was received") {
      this._queue.forEach((msg) => {
        msg.reject(new (0, $c0d10c4690969999$export$69aa9ab0334b212)((0, $c0d10c4690969999$export$38b3db05cbf0e240).ERROR_RESPONSE, {
          error: reason,
          msgType: msg.message.data?.t,
          data: msg.message.data?.d,
          fatal: false
        }));
      });
      this._queue = [];
    }
    _resolveReject(message, resolve = true) {
      const queuedMessage = this._queue.find((msg) => msg.message.id === message.id);
      if (queuedMessage) {
        if (resolve) {
          (0, $e0900798b6cc045b$export$af88d00dbe7f521).debug("[MessageDispatcher] Resolve", message);
          queuedMessage.resolve(message);
        } else {
          (0, $e0900798b6cc045b$export$af88d00dbe7f521).debug("[MessageDispatcher] Reject", message);
          queuedMessage.reject(message);
        }
        this._queue = this._queue.filter((msg) => msg.message.id !== message.id);
        (0, $e0900798b6cc045b$export$af88d00dbe7f521).debug("[MessageDispatcher] Queue", this._queue);
      }
      return message;
    }
    resolve(message) {
      return this._resolveReject(message, true);
    }
    reject(message) {
      return this._resolveReject(message, false);
    }
    _gc() {
      const expired = [];
      this._queue = this._queue.filter((msg) => {
        const isValid = Date.now() - msg.timestamp < msg.timeout;
        if (!isValid) expired.push(msg);
        return isValid;
      });
      expired.forEach((msg) => {
        if (msg.message.type === (0, $c0d10c4690969999$export$38b3db05cbf0e240).CLIENT_MESSAGE) msg.reject(new (0, $c0d10c4690969999$export$69aa9ab0334b212)((0, $c0d10c4690969999$export$38b3db05cbf0e240).ERROR_RESPONSE, {
          error: "Timed out waiting for response",
          msgType: msg.message.data.t,
          data: msg.message.data.d,
          fatal: false
        }));
      });
      (0, $e0900798b6cc045b$export$af88d00dbe7f521).debug("[MessageDispatcher] GC", this._queue);
    }
  };
  function $2c5dde0c5bd6f5d0$export$84ac7cc1f1135f74(transport, bot) {
    const combine = (...values) => {
      if (values.includes(false)) return false;
      if (values.every((value) => value === true)) return true;
      return void 0;
    };
    return {
      mic: combine(transport.mic, bot?.audio_in),
      cam: combine(transport.cam, bot?.video_in),
      screenShare: combine(transport.screenShare, bot?.video_in, bot?.screen_in),
      botAudio: combine(transport.botAudio, bot?.audio_out),
      botVideo: combine(transport.botVideo, bot?.video_out)
    };
  }
  var $d0e914667cc5346b$exports = {};
  $parcel$export($d0e914667cc5346b$exports, "isAPIRequest", () => $d0e914667cc5346b$export$2dd7ca293b2783);
  $parcel$export($d0e914667cc5346b$exports, "makeRequest", () => $d0e914667cc5346b$export$699251e5611cc6db);
  function $d0e914667cc5346b$export$2dd7ca293b2783(value) {
    if (typeof value === "object" && value !== null && Object.keys(value).includes("endpoint")) {
      const endpoint = value["endpoint"];
      return typeof endpoint === "string" || endpoint instanceof URL || typeof Request !== "undefined" && endpoint instanceof Request;
    }
    return false;
  }
  async function $d0e914667cc5346b$export$699251e5611cc6db(cxnOpts, abortController) {
    if (!abortController) abortController = new AbortController();
    let handshakeTimeout;
    return new Promise((resolve, reject) => {
      (async () => {
        if (cxnOpts.timeout) handshakeTimeout = setTimeout(async () => {
          abortController.abort();
          reject(new Error("Timed out"));
        }, cxnOpts.timeout);
        let request;
        if (typeof Request !== "undefined" && cxnOpts.endpoint instanceof Request) {
          request = new Request(cxnOpts.endpoint, {
            signal: abortController.signal
          });
          if (cxnOpts.requestData) (0, $e0900798b6cc045b$export$af88d00dbe7f521).warn("[Pipecat Client] requestData in APIRequest is ignored when endpoint is a Request object");
          if (cxnOpts.headers) (0, $e0900798b6cc045b$export$af88d00dbe7f521).warn("[Pipecat Client] headers in APIRequest is ignored when endpoint is a Request object");
        } else request = new Request(cxnOpts.endpoint, {
          method: "POST",
          mode: "cors",
          headers: new Headers({
            "Content-Type": "application/json",
            ...Object.fromEntries((cxnOpts.headers ?? new Headers()).entries())
          }),
          body: JSON.stringify(cxnOpts.requestData),
          signal: abortController.signal
        });
        (0, $e0900798b6cc045b$export$af88d00dbe7f521).debug(`[Pipecat Client] Fetching from ${request.url}`);
        fetch(request).then((res) => {
          (0, $e0900798b6cc045b$export$af88d00dbe7f521).debug(`[Pipecat Client] Received response from ${request.url}`, res);
          if (!res.ok) {
            reject(res);
            return;
          }
          return res.json();
        }).then((data) => {
          resolve(data);
        }).catch((err) => {
          (0, $e0900798b6cc045b$export$af88d00dbe7f521).error(`[Pipecat Client] Error fetching: ${err}`);
          reject(err);
        }).finally(() => {
          if (handshakeTimeout) clearTimeout(handshakeTimeout);
        });
      })();
    });
  }
  var $7ef5cee66c377f4d$exports = {};
  $parcel$export($7ef5cee66c377f4d$exports, "Transport", () => $7ef5cee66c377f4d$export$86495b081fef8e52);
  $parcel$export($7ef5cee66c377f4d$exports, "TransportWrapper", () => $7ef5cee66c377f4d$export$82b6ede160a64a3c);
  var $7ef5cee66c377f4d$export$86495b081fef8e52 = class {
    constructor() {
      this._state = "disconnected";
      this._maxMessageSize = 65536;
    }
    /**
     * Establishes a connection with the remote server. This is the main entry
     * point for the transport to start sending and receiving media and messages.
     * This is called from PipecatClient.connect() and should not be called directly.
     * @param connectParams - This type will ultimately be defned by the transport
     * implementation. It is used to pass connection parameters to the transport.
     */
    connect(connectParams) {
      this._abortController = new AbortController();
      let validatedParams = connectParams;
      try {
        validatedParams = this._validateConnectionParams(connectParams);
      } catch (e) {
        throw new (0, $db6391dc7d757577$export$59b4786f333aac02)(`Invalid connection params: ${e.message}. Please check your connection params and try again.`);
      }
      return this._connect(validatedParams);
    }
    /**
     * Allow the transports to determine how the bot was started.
     */
    get startBotParams() {
      return this._startBotParams;
    }
    /**
     * Set the parameters used to start the bot.
     * @param startBotParams
     */
    set startBotParams(startBotParams) {
      if (typeof Request !== "undefined" && startBotParams.endpoint instanceof Request) {
        this._startBotParams = {
          ...startBotParams,
          endpoint: startBotParams.endpoint.clone()
        };
        return;
      }
      this._startBotParams = startBotParams;
    }
    /**
     * The raw response from the start-bot endpoint, stored alongside
     * startBotParams by PipecatClient.startBot() and cleared on disconnect.
     * Consumers parse what they need from it lazily (e.g. the advertised
     * fileUploadUrl); its shape is backend-specific and not part of the RTVI
     * contract.
     */
    get startBotResponse() {
      return this._startBotResponse;
    }
    set startBotResponse(response) {
      this._startBotResponse = response;
    }
    /**
     * Information about the client library (the same data sent in
     * `client-ready`), set by PipecatClient just before connect(). Transports
     * may report parts of it to their own service, e.g. for call logs.
     */
    get aboutClient() {
      return this._aboutClient;
    }
    set aboutClient(about) {
      this._aboutClient = about;
    }
    /**
     * Disconnects the transport from the remote server. This is called from
     * PipecatClient.disconnect() and should not be called directly.
     */
    disconnect() {
      if (this._abortController) this._abortController.abort();
      return this._disconnect();
    }
    /**
     * Maximum size, in bytes, of a single message that this transport will attempt
     * to send. Callers should ensure that any outbound {@link RTVIMessage} payloads
     * do not exceed this limit to avoid transport or server errors.
     */
    get maxMessageSize() {
      return this._maxMessageSize;
    }
    /**
     * The media this transport, in this environment, can carry. Known before
     * connecting. Transports override this; the default rules nothing out.
     */
    get mediaSupport() {
      return {};
    }
  };
  var $7ef5cee66c377f4d$export$82b6ede160a64a3c = class {
    constructor(transport) {
      this._transport = transport;
      this._proxy = new Proxy(this._transport, {
        get: (target, prop, receiver) => {
          if (typeof target[prop] === "function") {
            let errMsg;
            switch (String(prop)) {
              // Disable methods that modify the lifecycle of the call. These operations
              // should be performed via the Pipecat client in order to keep state in sync.
              case "initialize":
                errMsg = `Direct calls to initialize() are disabled and used internally by the PipecatClient.`;
                break;
              case "initDevices":
                errMsg = `Direct calls to initDevices() are disabled. Please use the PipecatClient.initDevices() wrapper or let PipecatClient.connect() call it for you.`;
                break;
              case "sendReadyMessage":
                errMsg = `Direct calls to sendReadyMessage() are disabled and used internally by the PipecatClient.`;
                break;
              case "connect":
                errMsg = `Direct calls to connect() are disabled. Please use the PipecatClient.connect() wrapper.`;
                break;
              case "disconnect":
                errMsg = `Direct calls to disconnect() are disabled. Please use the PipecatClient.disconnect() wrapper.`;
                break;
            }
            if (errMsg) return () => {
              throw new Error(errMsg);
            };
            return (...args) => {
              return target[prop](...args);
            };
          }
          return Reflect.get(target, prop, receiver);
        }
      });
    }
    get proxy() {
      return this._proxy;
    }
  };
  var $dfd757760e36925b$exports = {};
  $parcel$export($dfd757760e36925b$exports, "learnAboutClient", () => $dfd757760e36925b$export$7eb7b0a641098f31);
  $parcel$export($dfd757760e36925b$exports, "messageSizeWithinLimit", () => $dfd757760e36925b$export$48f8227f1e7323f5);
  function $dfd757760e36925b$export$7eb7b0a641098f31() {
    let about = {
      library: (0, $e3bad9cc25e327f7$exports.name),
      library_version: (0, $e3bad9cc25e327f7$exports.version),
      platform_details: {}
    };
    let navAgentInfo = null;
    if (window?.navigator?.userAgent) try {
      navAgentInfo = (0, Bowser).parse(window.navigator.userAgent);
    } catch (_) {
    }
    if (navAgentInfo?.browser?.name) about.platform_details.browser = navAgentInfo.browser.name;
    if (navAgentInfo?.browser?.name === "Safari" && !navAgentInfo.browser.version) about.platform_details.browser_version = "Web View";
    else if (navAgentInfo?.browser?.version) about.platform_details.browser_version = navAgentInfo.browser.version;
    if (navAgentInfo?.platform?.type) about.platform_details.platform_type = navAgentInfo.platform.type;
    if (navAgentInfo?.engine?.name) about.platform_details.engine = navAgentInfo.engine.name;
    if (navAgentInfo?.os) {
      about.platform = navAgentInfo.os.name;
      about.platform_version = navAgentInfo.os.version;
    }
    return about;
  }
  function $dfd757760e36925b$export$48f8227f1e7323f5(message, maxSize) {
    const getSizeInBytes = (obj) => {
      const jsonString = JSON.stringify(obj);
      const encoder = new TextEncoder();
      const bytes = encoder.encode(jsonString);
      return bytes.length;
    };
    const size = getSizeInBytes(message);
    return size <= maxSize;
  }
  var $364c127d152b1085$var$__decorate = function(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
  };
  function $364c127d152b1085$var$deviceErrorReasonFromType(type) {
    switch (type) {
      case "in-use":
        return "already-in-use";
      case "permissions":
        return "blocked";
      case "not-found":
        return "not-found";
      case "undefined-mediadevices":
        return "not-supported";
      case "constraints":
        return "invalid-constraints";
      case "unknown":
      default:
        return "unknown";
    }
  }
  var $364c127d152b1085$var$MAX_TIMEOUT_MS = 2147483647;
  var $364c127d152b1085$var$RTVIEventEmitter = class extends (0, import_events.default) {
  };
  var $364c127d152b1085$export$8f7f86a77535f7a3 = class extends $364c127d152b1085$var$RTVIEventEmitter {
    constructor(options) {
      super();
      this._functionCallCallbacks = {};
      this._llmFunctionCallWarned = false;
      this._deprecationsWarned = /* @__PURE__ */ new Set();
      this._botVersion = [
        0,
        0,
        0
      ];
      this._botDelivery = null;
      this._flowNode = null;
      this._mediaState = {
        mic: {
          state: "uninitialized"
        },
        cam: {
          state: "uninitialized"
        }
      };
      this._devicesAsIs = false;
      this._devicesTouched = false;
      this._inSession = false;
      this._devicesUsed = false;
      (0, $c0d10c4690969999$export$e4036f9b8ddb7379)((0, $dfd757760e36925b$export$7eb7b0a641098f31)());
      this._transport = options.transport;
      this._transportWrapper = new (0, $7ef5cee66c377f4d$export$82b6ede160a64a3c)(this._transport);
      this._disconnectOnBotDisconnect = options.disconnectOnBotDisconnect ?? true;
      this._userCallbacks = options.callbacks;
      const wrappedCallbacks = {
        ...options.callbacks,
        onMessageError: (message) => {
          options?.callbacks?.onMessageError?.(message);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).MessageError, message);
        },
        onError: (message) => {
          options?.callbacks?.onError?.(message);
          try {
            this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).Error, message);
          } catch (e) {
            if (e instanceof Error && e.message.includes("Unhandled error")) {
              if (!options?.callbacks?.onError) (0, $e0900798b6cc045b$export$af88d00dbe7f521).debug("No onError callback registered to handle error", message);
            } else (0, $e0900798b6cc045b$export$af88d00dbe7f521).debug("Could not emit error", message, e);
          }
          const data = message.data;
          if (data?.fatal) {
            (0, $e0900798b6cc045b$export$af88d00dbe7f521).error("Fatal error reported. Disconnecting...");
            this._pendingConnection?.reject(new $db6391dc7d757577$export$59b4786f333aac02(data.error ?? data.message ?? "Fatal error before the bot was ready."));
            this.disconnect();
          }
        },
        onConnected: () => {
          options?.callbacks?.onConnected?.();
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).Connected);
        },
        onDisconnected: () => {
          this._pendingConnection?.reject(new $db6391dc7d757577$export$e0624a511a2c4e9("Transport disconnected before the bot was ready."));
          this._endSession();
          this._messageDispatcher?.disconnect();
          this._clearBotState();
          options?.callbacks?.onDisconnected?.();
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).Disconnected);
        },
        onTransportStateChanged: (state) => {
          options?.callbacks?.onTransportStateChanged?.(state);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).TransportStateChanged, state);
          if (state === "ready") this._flushPendingUISnapshot();
        },
        onParticipantJoined: (p) => {
          options?.callbacks?.onParticipantJoined?.(p);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).ParticipantConnected, p);
        },
        onParticipantLeft: (p) => {
          options?.callbacks?.onParticipantLeft?.(p);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).ParticipantLeft, p);
        },
        onTrackStarted: (track, p) => {
          options?.callbacks?.onTrackStarted?.(track, p);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).TrackStarted, track, p);
        },
        onTrackStopped: (track, p) => {
          options?.callbacks?.onTrackStopped?.(track, p);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).TrackStopped, track, p);
        },
        onScreenTrackStarted: (track, p) => {
          options?.callbacks?.onScreenTrackStarted?.(track, p);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).ScreenTrackStarted, track, p);
        },
        onScreenTrackStopped: (track, p) => {
          options?.callbacks?.onScreenTrackStopped?.(track, p);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).ScreenTrackStopped, track, p);
        },
        onScreenShareError: (errorMessage) => {
          options?.callbacks?.onScreenShareError?.(errorMessage);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).ScreenShareError, errorMessage);
        },
        onUnsupportedFeature: (error) => {
          options?.callbacks?.onUnsupportedFeature?.(error);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).UnsupportedFeature, error);
        },
        onAvailableCamsUpdated: (cams) => {
          options?.callbacks?.onAvailableCamsUpdated?.(cams);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).AvailableCamsUpdated, cams);
        },
        onAvailableMicsUpdated: (mics) => {
          options?.callbacks?.onAvailableMicsUpdated?.(mics);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).AvailableMicsUpdated, mics);
        },
        onAvailableSpeakersUpdated: (speakers) => {
          options?.callbacks?.onAvailableSpeakersUpdated?.(speakers);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).AvailableSpeakersUpdated, speakers);
        },
        onCamUpdated: (cam) => {
          if (cam?.deviceId) this._markDeviceGranted("cam");
          options?.callbacks?.onCamUpdated?.(cam);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).CamUpdated, cam);
        },
        onMicUpdated: (mic) => {
          if (mic?.deviceId) this._markDeviceGranted("mic");
          options?.callbacks?.onMicUpdated?.(mic);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).MicUpdated, mic);
        },
        onSpeakerUpdated: (speaker) => {
          options?.callbacks?.onSpeakerUpdated?.(speaker);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).SpeakerUpdated, speaker);
        },
        onDeviceError: (error) => {
          this._classifyAndApplyDeviceError(error);
          options?.callbacks?.onDeviceError?.(error);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).DeviceError, error);
        },
        onBotStarted: (botResponse) => {
          options?.callbacks?.onBotStarted?.(botResponse);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).BotStarted, botResponse);
        },
        onBotConnected: (p) => {
          options?.callbacks?.onBotConnected?.(p);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).BotConnected, p);
        },
        onBotReady: (botReadyData) => {
          options?.callbacks?.onBotReady?.(botReadyData);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).BotReady, botReadyData);
        },
        onBotDisconnected: (p) => {
          this._setBotDelivery(null);
          options?.callbacks?.onBotDisconnected?.(p);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).BotDisconnected, p);
          if (this._disconnectOnBotDisconnect) {
            (0, $e0900798b6cc045b$export$af88d00dbe7f521).info("Bot disconnected. Disconnecting client...");
            this._pendingConnection?.reject(new $db6391dc7d757577$export$72ae9f3e8aa34f5b("Bot disconnected before it was ready."));
            this.disconnect();
          }
        },
        onUserStartedSpeaking: () => {
          options?.callbacks?.onUserStartedSpeaking?.();
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).UserStartedSpeaking);
        },
        onUserStoppedSpeaking: () => {
          options?.callbacks?.onUserStoppedSpeaking?.();
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).UserStoppedSpeaking);
        },
        onBotStartedSpeaking: () => {
          options?.callbacks?.onBotStartedSpeaking?.();
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).BotStartedSpeaking);
        },
        onBotStoppedSpeaking: () => {
          options?.callbacks?.onBotStoppedSpeaking?.();
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).BotStoppedSpeaking);
        },
        onBotInterrupted: () => {
          options?.callbacks?.onBotInterrupted?.();
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).BotInterrupted);
        },
        onClientUserAudioLevel: (level) => {
          options?.callbacks?.onClientUserAudioLevel?.(level);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).ClientUserAudioLevel, level);
        },
        onClientBotAudioLevel: (level) => {
          options?.callbacks?.onClientBotAudioLevel?.(level);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).ClientBotAudioLevel, level);
        },
        // Older transports report the user's level as local and the bot's as remote.
        onRemoteAudioLevel: (level, p) => {
          wrappedCallbacks.onClientBotAudioLevel?.(level);
          this._warnIfDeprecatedInUse("onRemoteAudioLevel", (0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).RemoteAudioLevel, "Please use onClientBotAudioLevel instead.");
          options?.callbacks?.onRemoteAudioLevel?.(level, p);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).RemoteAudioLevel, level, p);
        },
        onLocalAudioLevel: (level) => {
          wrappedCallbacks.onClientUserAudioLevel?.(level);
          this._warnIfDeprecatedInUse("onLocalAudioLevel", (0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).LocalAudioLevel, "Please use onClientUserAudioLevel instead.");
          options?.callbacks?.onLocalAudioLevel?.(level);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).LocalAudioLevel, level);
        },
        onUserMuteStarted: () => {
          options?.callbacks?.onUserMuteStarted?.();
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).UserMuteStarted);
        },
        onUserMuteStopped: () => {
          options?.callbacks?.onUserMuteStopped?.();
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).UserMuteStopped);
        },
        onUserTranscript: (data) => {
          this._warnIfDeprecatedInUse("onUserTranscript", (0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).UserTranscript, "Please use onUserInput to show what the user said, or onSttRawText to inspect what the STT produced.");
          options?.callbacks?.onUserTranscript?.(data);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).UserTranscript, data);
        },
        onUserInput: (data) => {
          options?.callbacks?.onUserInput?.(data);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).UserInput, data);
        },
        onBotOutput: (data) => {
          options?.callbacks?.onBotOutput?.(data);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).BotOutput, data);
        },
        onBotDeliveryUpdated: (data) => {
          options?.callbacks?.onBotDeliveryUpdated?.(data);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).BotDeliveryUpdated, data);
        },
        onBotExpression: (data) => {
          options?.callbacks?.onBotExpression?.(data);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).BotExpression, data);
        },
        onBotTranscript: (text) => {
          this._warnIfDeprecatedInUse("onBotTranscript", (0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).BotTranscript, "Please use onBotOutput instead.");
          options?.callbacks?.onBotTranscript?.(text);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).BotTranscript, text);
        },
        onBotLlmText: (text) => {
          this._warnIfDeprecatedInUse("onBotLlmText", (0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).BotLlmText, "Please use onBotOutput to show the bot's text, or onLlmRawText to inspect what the LLM produced.");
          options?.callbacks?.onBotLlmText?.(text);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).BotLlmText, text);
        },
        onBotLlmStarted: () => {
          options?.callbacks?.onBotLlmStarted?.();
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).BotLlmStarted);
        },
        onBotLlmStopped: () => {
          options?.callbacks?.onBotLlmStopped?.();
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).BotLlmStopped);
        },
        onBotTtsText: (text) => {
          this._warnIfDeprecatedInUse("onBotTtsText", (0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).BotTtsText, "Please use onBotOutput to show the bot's text, or onTtsRawText to inspect what the TTS produced.");
          options?.callbacks?.onBotTtsText?.(text);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).BotTtsText, text);
        },
        onVadUserStartedSpeaking: () => {
          options?.callbacks?.onVadUserStartedSpeaking?.();
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).VadUserStartedSpeaking);
        },
        onVadUserStoppedSpeaking: () => {
          options?.callbacks?.onVadUserStoppedSpeaking?.();
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).VadUserStoppedSpeaking);
        },
        onServerUserAudioLevel: (data) => {
          options?.callbacks?.onServerUserAudioLevel?.(data);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).ServerUserAudioLevel, data);
        },
        onServerBotAudioLevel: (data) => {
          options?.callbacks?.onServerBotAudioLevel?.(data);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).ServerBotAudioLevel, data);
        },
        onSystemLog: (data) => {
          options?.callbacks?.onSystemLog?.(data);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).SystemLog, data);
        },
        onBotLlmMarker: (data) => {
          options?.callbacks?.onBotLlmMarker?.(data);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).BotLlmMarker, data);
        },
        onSttRawText: (data) => {
          options?.callbacks?.onSttRawText?.(data);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).SttRawText, data);
        },
        onLlmRawText: (data) => {
          options?.callbacks?.onLlmRawText?.(data);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).LlmRawText, data);
        },
        onTtsRawText: (data) => {
          options?.callbacks?.onTtsRawText?.(data);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).TtsRawText, data);
        },
        onBotTtsStarted: () => {
          options?.callbacks?.onBotTtsStarted?.();
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).BotTtsStarted);
        },
        onBotTtsStopped: () => {
          options?.callbacks?.onBotTtsStopped?.();
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).BotTtsStopped);
        }
      };
      this._options = {
        ...options,
        callbacks: wrappedCallbacks,
        enableMic: options.enableMic ?? true,
        enableCam: options.enableCam ?? false,
        enableScreenShare: options.enableScreenShare ?? false
      };
      this._initialize();
      (0, $e0900798b6cc045b$export$af88d00dbe7f521).debug("[Pipecat Client] Initialized", this.version);
    }
    setLogLevel(level) {
      (0, $e0900798b6cc045b$export$af88d00dbe7f521).setLevel(level);
    }
    // ------ Transport methods
    /**
     * Initialize local media devices, turning them on as enableMic /
     * enableCam say. It is meant to be called once between sessions: after
     * any initDevices(), enableMic(), enableCam() or connect() it changes
     * nothing and only reports the device lists again, until disconnect().
     * Called before connect(), it also makes connect() keep the devices as
     * they are.
     *
     * A device that fails here (e.g. blocked) is recovered with enableMic() /
     * enableCam(), not another initDevices().
     */
    async initDevices() {
      this._noteDeviceCall();
      this._devicesUsed = true;
      if (this._devicesTouched) {
        await this._reportDevices();
        return;
      }
      this._devicesTouched = true;
      await this._initTransportDevices();
    }
    /** Record a device call; outside a session it switches connect() to as-is. */
    _noteDeviceCall() {
      if (this._inSession) return;
      this._devicesAsIs = true;
    }
    /** Report the device lists, as an initDevices() that runs would. */
    async _reportDevices() {
      const callbacks = this._options.callbacks;
      try {
        const [mics, cams, speakers] = await Promise.all([
          this._transport.getAllMics(),
          this._transport.getAllCams(),
          this._transport.getAllSpeakers()
        ]);
        callbacks?.onAvailableMicsUpdated?.(mics);
        callbacks?.onAvailableCamsUpdated?.(cams);
        callbacks?.onAvailableSpeakersUpdated?.(speakers);
      } catch (e) {
        (0, $e0900798b6cc045b$export$af88d00dbe7f521).debug("[Pipecat Client] Could not list devices", e);
      }
    }
    /**
     * Have the transport turn the devices on by enableMic / enableCam.
     *
     * Drives MediaState transitions: both mic and cam move to 'initializing' on
     * entry. On success, each device moves to 'granted' only if the transport
     * reports it as acquired (via onMicUpdated / onCamUpdated with a real
     * deviceId); otherwise that device falls back to 'uninitialized'. On
     * failure the in-flight DeviceError (if any) classifies the affected
     * device(s) per-device; anything still at 'initializing' falls back to
     * 'unknown'. The original error is always re-thrown.
     */
    async _initTransportDevices() {
      (0, $e0900798b6cc045b$export$af88d00dbe7f521).debug("[Pipecat Client] Initializing devices...");
      this._setMediaState({
        mic: {
          state: "initializing"
        },
        cam: {
          state: "initializing"
        }
      });
      try {
        await this._transport.initDevices();
        this._resolveLingeringInitializing({
          state: "uninitialized"
        });
      } catch (error) {
        this._resolveLingeringInitializing({
          state: "error",
          reason: "unknown"
        });
        throw error;
      } finally {
        await this._enrichFromPermissionsAPI();
      }
    }
    /**
     * After the transport's initDevices() resolves or rejects, any device
     * still at 'initializing' didn't receive a 'granted' upgrade from
     * onMicUpdated / onCamUpdated and wasn't classified by a DeviceError
     * (which would have moved it to 'error'). Apply the supplied fallback so
     * it doesn't linger.
     *
     * On success, fallback is 'uninitialized' (the transport simply didn't
     * speak to that device — e.g. daily-js skipping cam under
     * startVideoOff: true). On failure, fallback is an 'unknown' error (we
     * know something went wrong but can't pin it on this device).
     */
    _resolveLingeringInitializing(fallback) {
      const patch = {};
      for (const kind of [
        "mic",
        "cam"
      ]) if (this._mediaState[kind].state === "initializing") patch[kind] = fallback;
      if (Object.keys(patch).length > 0) this._setMediaState(patch);
    }
    /**
     * Upgrade a device to 'granted'. Called from the wrapped onMicUpdated /
     * onCamUpdated when the transport reports an actual selected device.
     * Allowed from any state — a previously errored device (e.g. 'not-found'
     * because the cam was unplugged) can recover when the device reappears
     * on a subsequent initDevices() call.
     */
    _markDeviceGranted(kind) {
      if (this._mediaState[kind].state !== "granted") this._setMediaState({
        [kind]: {
          state: "granted"
        }
      });
    }
    /**
     * startBot() is a method that initiates the bot by posting to a specified endpoint
     * that optionally returns connection parameters for establishing a transport session.
     * @param startBotParams
     * @returns Promise that resolves to TransportConnectionParams or unknown
     */
    async startBot(startBotParams) {
      this._inSession = true;
      await this._applyDeviceFlags();
      this._transport.state = "authenticating";
      this._transport.startBotParams = startBotParams;
      this._abortController = new AbortController();
      let response;
      try {
        response = await (0, $d0e914667cc5346b$export$699251e5611cc6db)(startBotParams, this._abortController);
      } catch (e) {
        let errMsg = "An unknown error occurred while starting the bot.";
        let status;
        if (e instanceof Response) {
          const errResp = await e.json();
          errMsg = errResp.info ?? errResp.detail ?? e.statusText;
          status = e.status;
        } else if (e instanceof Error) errMsg = e.message;
        this._options.callbacks?.onError?.(new (0, $c0d10c4690969999$export$69aa9ab0334b212)((0, $c0d10c4690969999$export$38b3db05cbf0e240).ERROR_RESPONSE, {
          message: errMsg,
          fatal: true
        }));
        throw new $db6391dc7d757577$export$e7544ab812238a61(errMsg, status);
      }
      this._transport.state = "authenticated";
      this._transport.startBotResponse = response;
      this._options.callbacks?.onBotStarted?.(response);
      return response;
    }
    /**
     * The `connect` function establishes a transport session and awaits a
     * bot-ready signal, handling various connection states and errors.
     * @param {TransportConnectionParams} [connectParams] -
     * The `connectParams` parameter in the `connect` method should be of type
     * `TransportConnectionParams`. This parameter is passed to the transport
     * for establishing a transport session.
     * NOTE: `connectParams` as type `ConnectionEndpoint` IS NOW DEPRECATED. If you
     * want to authenticate and connect to a bot in one step, use
     * `startBotAndConnect()` instead.
     * @returns The bot's ready data once the RTVI handshake completes.
     * Rejects on connection failure, if the transport disconnects, or if
     * bot-ready doesn't arrive within connectionTimeoutMs. Rejects with
     * ConnectionCancelledError if disconnect() is called or the bot leaves
     * first.
     */
    async connect(connectParams) {
      if (connectParams && (0, $d0e914667cc5346b$export$2dd7ca293b2783)(connectParams)) {
        (0, $e0900798b6cc045b$export$af88d00dbe7f521).warn("Calling connect with an API endpoint is deprecated. Use startBotAndConnect() instead.");
        return this.startBotAndConnect(connectParams);
      }
      if (this._pendingConnection) throw new $db6391dc7d757577$export$cc240eab14fa4f50();
      return new Promise((resolve, reject) => {
        let timer;
        const cleanup = () => {
          clearTimeout(timer);
          if (this._pendingConnection === pending) this._pendingConnection = void 0;
        };
        const pending = {
          resolve: (data) => {
            cleanup();
            resolve(data);
          },
          reject: (error) => {
            cleanup();
            reject(error);
          }
        };
        this._pendingConnection = pending;
        const fail = (error) => {
          if (this._pendingConnection !== pending) return;
          pending.reject(error);
          this.disconnect().catch((disconnectError) => {
            (0, $e0900798b6cc045b$export$af88d00dbe7f521).warn("Failed to disconnect after connection error", disconnectError);
          });
        };
        (async () => {
          try {
            this._inSession = true;
            await this._applyDeviceFlags();
            if (this._pendingConnection !== pending) return;
            this._transport.aboutClient = (0, $c0d10c4690969999$export$7ef07f42a5f6c00a)();
            await this._transport.connect(connectParams);
            if (this._pendingConnection !== pending) return;
            await this._transport.sendReadyMessage();
            if (this._pendingConnection !== pending) return;
            let timeoutMs = this._options.connectionTimeoutMs ?? 3e4;
            if (!(timeoutMs >= 0)) {
              (0, $e0900798b6cc045b$export$af88d00dbe7f521).warn(`Invalid connectionTimeoutMs ${timeoutMs}, using 30000 instead`);
              timeoutMs = 3e4;
            }
            if (timeoutMs > 0 && timeoutMs <= $364c127d152b1085$var$MAX_TIMEOUT_MS) timer = setTimeout(() => fail(new $db6391dc7d757577$export$c67992fa684a81a6()), timeoutMs);
          } catch (error) {
            fail(error);
          }
        })();
      });
    }
    /**
     * Unless the client is as-is, turn the devices on by enableMic /
     * enableCam. A device that fails to start is reported through
     * onDeviceError and doesn't stop the connection.
     */
    async _applyDeviceFlags() {
      const apply = !this._devicesAsIs && !this._devicesTouched;
      this._devicesTouched = true;
      this._devicesUsed = true;
      if (!apply) return;
      try {
        await this._initTransportDevices();
      } catch (e) {
        (0, $e0900798b6cc045b$export$af88d00dbe7f521).warn("[Pipecat Client] Devices failed to start", e);
      }
    }
    async startBotAndConnect(startBotParams) {
      const connectionParams = await this.startBot(startBotParams);
      return this.connect(connectionParams);
    }
    /**
     * Warn once when a deprecated callback is set, or its event has a listener.
     */
    _warnIfDeprecatedInUse(callback, event, replacement) {
      if (this._deprecationsWarned.has(callback)) return;
      if (!this._userCallbacks?.[callback] && this.listenerCount(event) === 0) return;
      (0, $e0900798b6cc045b$export$af88d00dbe7f521).warn(`[Pipecat Client] ${callback} is deprecated. ${replacement}`);
      this._deprecationsWarned.add(callback);
    }
    /** Report a sound or pause the bot performed, from its output. */
    _reportBotExpression(data) {
      if (data.output_type === (0, $c0d10c4690969999$export$f4155fe65a9ed99f).EXPRESSION_SOUND) this._options.callbacks?.onBotExpression?.({
        kind: (0, $c0d10c4690969999$export$8b57e057b8065e23).SOUND,
        sound: data.text
      });
      else if (data.output_type === (0, $c0d10c4690969999$export$f4155fe65a9ed99f).EXPRESSION_PAUSE) this._options.callbacks?.onBotExpression?.({
        kind: (0, $c0d10c4690969999$export$8b57e057b8065e23).PAUSE,
        duration_ms: Number(data.text)
      });
    }
    /**
     * Track the bot's delivery, reporting each change. A delivery is a set, so
     * the same names in another order are no change.
     */
    _setBotDelivery(delivery) {
      const previous = this._botDelivery;
      const same = delivery === null || previous === null ? delivery === previous : delivery.length === previous.length && delivery.every((name) => previous.includes(name));
      if (same) return;
      this._botDelivery = delivery && [
        ...delivery
      ];
      this._options.callbacks?.onBotDeliveryUpdated?.({
        delivery: this._botDelivery,
        previous
      });
    }
    /**
     * Disconnect the voice client from the transport
     * Reset / reinitialize transport and abort any pending requests
     */
    async disconnect() {
      this._pendingConnection?.reject(new $db6391dc7d757577$export$72ae9f3e8aa34f5b());
      this._endSession();
      this.stopUISnapshotStream();
      this._transport.startBotResponse = void 0;
      this._clearBotState();
      await this._transport.disconnect();
      this._messageDispatcher.disconnect();
    }
    /**
     * The next stretch before connect() starts fresh: initDevices() works
     * again, and connect() applies the flags unless the client is as-is.
     */
    _endSession() {
      this._inSession = false;
      this._devicesTouched = false;
    }
    /**
     * The _initialize function performs internal set up of the transport and
     * message dispatcher.
     */
    _initialize() {
      this._transport.initialize(this._options, this.handleMessage.bind(this));
      this._messageDispatcher = new (0, $769bb602511974a1$export$e9a960646cc432aa)(this._sendMessage.bind(this));
    }
    /**
     * Clear what the bot reported, its protocol version, capabilities, delivery
     * and flow node, once the client is disconnected from it.
     */
    _clearBotState() {
      this._botVersion = [
        0,
        0,
        0
      ];
      this._setBotCapabilities(void 0);
      this._setBotDelivery(null);
      this._flowNode = null;
    }
    /**
     * Set the bot's capabilities and emit MediaSupportUpdated if that changes
     * mediaSupport. The callback always receives a fresh object.
     */
    _setBotCapabilities(capabilities) {
      const previous = this.mediaSupport;
      this._botCapabilities = capabilities;
      const next = this.mediaSupport;
      const keys = Object.keys({
        ...previous,
        ...next
      });
      if (keys.every((key) => previous[key] === next[key])) return;
      this._options.callbacks?.onMediaSupportChanged?.(this.mediaSupport);
      this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).MediaSupportUpdated, this.mediaSupport);
    }
    /**
     * Apply a partial MediaState patch and emit MediaStateUpdated if the patch
     * actually changes anything. The callback always receives a fresh object.
     */
    _setMediaState(patch) {
      const next = {
        ...this._mediaState,
        ...patch
      };
      if (this._statusEquals(next.mic, this._mediaState.mic) && this._statusEquals(next.cam, this._mediaState.cam)) return;
      this._mediaState = next;
      this._options.callbacks?.onMediaStateChanged?.(this.mediaState);
      this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).MediaStateUpdated, this.mediaState);
    }
    /**
     * Structural equality for two DeviceStatus values. Distinct error
     * statuses (different `reason` or `details`) are treated as distinct so a
     * status update fires when the underlying error changes, even if `state`
     * was already 'error'.
     */
    _statusEquals(a, b) {
      if (a.state !== b.state) return false;
      if (a.state === "error" && b.state === "error") return a.reason === b.reason && a.details === b.details;
      return true;
    }
    /**
     * Map a DeviceError onto a partial MediaState patch and apply it. Mirrors
     * daily-react's camera-error classifier — affected devices flip to an
     * `'error'` status carrying the reason and the original error payload.
     */
    _classifyAndApplyDeviceError(error) {
      const status = {
        state: "error",
        reason: $364c127d152b1085$var$deviceErrorReasonFromType(error.type),
        details: error.details
      };
      const patch = {};
      if (error.devices.includes("mic")) patch.mic = status;
      if (error.devices.includes("cam")) patch.cam = status;
      if (Object.keys(patch).length === 0) return;
      this._setMediaState(patch);
    }
    /**
     * Permissions API enrichment, run AFTER the transport's initDevices()
     * resolves. By that point the prompt (if any) has been dismissed, and the
     * Permissions API's `denied` answer is authoritative — it overrides any
     * under-reported DeviceError.
     *
     * Concrete case worth flagging: on a page where the user previously
     * blocked permissions, daily-js's `camera-error` only names whichever
     * device the transport tried first when re-initializing — even though
     * both are blocked. Re-querying here catches the missing one. Worth a
     * follow-up daily-js ticket.
     *
     * Silently no-ops where the API is unavailable (Safari, some mobile
     * browsers) or throws on an unsupported descriptor.
     */
    async _enrichFromPermissionsAPI() {
      const permissions = globalThis.navigator?.permissions;
      if (!permissions?.query) return;
      const query = permissions.query.bind(permissions);
      const patch = {};
      await Promise.all([
        "mic",
        "cam"
      ].map(async (kind) => {
        try {
          const result = await query({
            name: kind === "mic" ? "microphone" : "camera"
          });
          if (result.state === "denied") patch[kind] = {
            state: "error",
            reason: "blocked"
          };
        } catch {
        }
      }));
      if (Object.keys(patch).length > 0) this._setMediaState(patch);
    }
    /**
     * Internal wrapper around the transport's sendMessage method
     */
    _sendMessage(message) {
      if (!(0, $dfd757760e36925b$export$48f8227f1e7323f5)(message, this._transport.maxMessageSize)) {
        const msg = `Message data too large. Max size is ${this._transport.maxMessageSize}`;
        this._options.callbacks?.onError?.((0, $c0d10c4690969999$export$69aa9ab0334b212).error(msg, false));
        throw new $db6391dc7d757577$export$78e1011ee1942cf6(msg);
      }
      try {
        this._transport.sendMessage(message);
      } catch (error) {
        if (error instanceof Error) this._options.callbacks?.onError?.((0, $c0d10c4690969999$export$69aa9ab0334b212).error(error.message, false));
        else this._options.callbacks?.onError?.((0, $c0d10c4690969999$export$69aa9ab0334b212).error("Unknown error sending message", false));
        throw error;
      }
    }
    /**
     * Get the current state of the transport
     */
    get connected() {
      return [
        "connected",
        "ready"
      ].includes(this._transport.state);
    }
    get transport() {
      return this._transportWrapper.proxy;
    }
    get state() {
      return this._transport.state;
    }
    /**
     * Per-device device state (mic, cam). Independent of transport state.
     *
     * Updated by initDevices() and DeviceError events. Returns a snapshot — to
     * track changes, subscribe to RTVIEvent.MediaStateUpdated or pass an
     * onMediaStateChanged callback in the client constructor.
     */
    get mediaState() {
      return {
        mic: {
          ...this._mediaState.mic
        },
        cam: {
          ...this._mediaState.cam
        }
      };
    }
    /**
     * Whether initDevices() still has work to do. Returns true if any device
     * the caller opted into (enableMic / enableCam) is still 'uninitialized'.
     * Devices the caller opted out of are not considered — they stay
     * 'uninitialized' by design and must not gate the implicit init.
     *
     * Consumers (e.g. the useMediaState hook) can use it to decide whether to
     * show a device prompt. connect() and startBot() don't use it: they follow
     * the as-is / by-the-flags rules on initDevices().
     */
    needsInit() {
      if (this._options.enableMic !== false && this._mediaState.mic.state === "uninitialized") return true;
      if (this._options.enableCam !== false && this._mediaState.cam.state === "uninitialized") return true;
      return false;
    }
    get version() {
      return (0, /* @__PURE__ */ $parcel$interopDefault($e3bad9cc25e327f7$exports)).version;
    }
    /**
     * What the bot does in this session, from its `bot-ready` message.
     *
     * Undefined before `bot-ready`, after disconnecting, and for bots that don't
     * send capabilities (RTVI protocol older than 2.2.0). Within the object, a
     * missing field means the bot can't tell.
     */
    get botCapabilities() {
      return this._botCapabilities;
    }
    /**
     * The node the bot's conversation flow, built with Pipecat Flows, is in:
     * the data of its latest `flow-node-entered` message (RTVI 2.4.0+).
     *
     * Null before the flow enters its first node, after disconnecting, and for
     * bots that don't run a flow. To track changes, subscribe to
     * RTVIEvent.FlowNodeEntered or pass an onFlowNodeEntered callback in the
     * client constructor.
     */
    get flowNode() {
      return this._flowNode;
    }
    /**
     * Whether each kind of media can flow in this session, combining what the
     * transport supports with the bot's capabilities. Before `bot-ready` it
     * reflects only the transport. `false` rules a kind of media out; a missing
     * or `undefined` value means it isn't ruled out. Returns a snapshot — to
     * track changes, subscribe to RTVIEvent.MediaSupportUpdated or pass an
     * onMediaSupportChanged callback in the client constructor.
     */
    get mediaSupport() {
      return (0, $2c5dde0c5bd6f5d0$export$84ac7cc1f1135f74)(this._transport.mediaSupport ?? {}, this._botCapabilities);
    }
    // ------ Device methods
    async getAllMics() {
      return await this._transport.getAllMics();
    }
    async getAllCams() {
      return await this._transport.getAllCams();
    }
    async getAllSpeakers() {
      return await this._transport.getAllSpeakers();
    }
    get selectedMic() {
      return this._transport.selectedMic;
    }
    get selectedCam() {
      try {
        return this._transport.selectedCam;
      } catch (e) {
        if (e instanceof $db6391dc7d757577$export$bd0820eb8444fcd9) {
          this._options.callbacks?.onUnsupportedFeature?.(e);
          return {};
        }
        throw e;
      }
    }
    get selectedSpeaker() {
      return this._transport.selectedSpeaker;
    }
    updateMic(micId) {
      this._transport.updateMic(micId);
    }
    updateCam(camId) {
      this._transport.updateCam(camId);
    }
    updateSpeaker(speakerId) {
      this._transport.updateSpeaker(speakerId);
    }
    enableMic(enable) {
      this._noteDeviceCall();
      this._devicesTouched = true;
      this._devicesUsed = true;
      this._transport.enableMic(enable);
    }
    /**
     * Whether the mic is on. initDevices(), enableMic() and connect() set it
     * to what they ask for straight away, and it goes back to false if that
     * fails; otherwise it follows the device, and a disconnect() turns it off.
     * Until the client's first device call, startBot() or connect() it
     * reports the enableMic flag, what those would turn on. After that it
     * doesn't go back to the flag: between sessions it's false, even when the
     * next connect() will turn the mic on by the flag.
     */
    get isMicEnabled() {
      if (!this._devicesUsed) return this._options.enableMic ?? true;
      return this._transport.isMicEnabled;
    }
    enableCam(enable) {
      this._noteDeviceCall();
      this._devicesTouched = true;
      this._devicesUsed = true;
      try {
        this._transport.enableCam(enable);
      } catch (e) {
        if (e instanceof $db6391dc7d757577$export$bd0820eb8444fcd9) this._options.callbacks?.onUnsupportedFeature?.(e);
        else throw e;
      }
    }
    /**
     * Whether the cam is on; see isMicEnabled. Until the client's first device
     * call, startBot() or connect() it reports the enableCam flag, or false
     * where the transport can't capture a cam.
     */
    get isCamEnabled() {
      if (!this._devicesUsed) return (this._options.enableCam ?? false) && this.mediaSupport.cam !== false;
      return this._transport.isCamEnabled;
    }
    tracks() {
      return this._transport.tracks();
    }
    enableScreenShare(enable) {
      try {
        return this._transport.enableScreenShare(enable);
      } catch (e) {
        if (e instanceof $db6391dc7d757577$export$bd0820eb8444fcd9) this._options.callbacks?.onUnsupportedFeature?.(e);
        else throw e;
      }
    }
    get isSharingScreen() {
      return this._transport.isSharingScreen;
    }
    // ------ Messages
    /**
     * Directly send a message to the bot via the transport.
     * Do not await a response.
     * @param msgType - a string representing the message type
     * @param data - a dictionary of data to send with the message
     */
    sendClientMessage(msgType, data) {
      this._sendMessage(new (0, $c0d10c4690969999$export$69aa9ab0334b212)((0, $c0d10c4690969999$export$38b3db05cbf0e240).CLIENT_MESSAGE, {
        t: msgType,
        d: data
      }));
    }
    /**
     * Send a named UI event to the server as a first-class RTVI
     * `ui-event` message.
     *
     * @param event - App-defined event.
     * @param payload - App-defined payload. Optional.
     */
    sendUIEvent(event, payload) {
      const data = {
        event,
        payload
      };
      this._sendMessage(new (0, $c0d10c4690969999$export$69aa9ab0334b212)((0, $c0d10c4690969999$export$38b3db05cbf0e240).UI_EVENT, data));
    }
    /**
     * Send DTMF tones to the server as first-class RTVI `dtmf` messages.
     *
     * Accepts a single key or a sequence of keys (e.g. "123#"). Bots on
     * RTVI protocol 2.1.0+ receive the keys as a single message; 2.0.x
     * bots receive one legacy `{button}` message per key. Bots older than
     * 2.0.0 don't support DTMF at all.
     *
     * @param dtmf - The DTMF key(s) to send (0-9, *, or #).
     */
    sendDTMF(dtmf) {
      if (!/^[0-9*#]+$/.test(dtmf)) throw new $db6391dc7d757577$export$59b4786f333aac02(`Invalid DTMF sequence "${dtmf}". Only 0-9, * and # are allowed.`);
      if (this._botVersion[0] < 2) throw new $db6391dc7d757577$export$bd0820eb8444fcd9("DTMF", "bot", "requires RTVI protocol 2.0.0+");
      const buttons = [
        ...dtmf
      ];
      if (this._botVersion[0] === 2 && this._botVersion[1] < 1) for (const button of buttons) this._sendMessage(new (0, $c0d10c4690969999$export$69aa9ab0334b212)((0, $c0d10c4690969999$export$38b3db05cbf0e240).DTMF, {
        button
      }));
      else {
        const data = {
          buttons
        };
        this._sendMessage(new (0, $c0d10c4690969999$export$69aa9ab0334b212)((0, $c0d10c4690969999$export$38b3db05cbf0e240).DTMF, data));
      }
    }
    /**
     * Start streaming UI snapshots to the server as
     * first-class `ui-snapshot` RTVI messages.
     *
     * Calling this again replaces any existing managed streamer with
     * the new options.
     */
    startUISnapshotStream(options = {}) {
      this.stopUISnapshotStream();
      this._uiSnapshotStreamer = new (0, $4a4f32f44a93ea38$export$d1b25383c8328718)((snapshot) => {
        if (this.state !== "ready") {
          this._pendingUISnapshot = snapshot;
          return;
        }
        this._sendUISnapshot(snapshot);
      }, options);
      this._uiSnapshotStreamer.start();
    }
    /**
     * Stop the managed UI snapshot stream, if one is active.
     */
    stopUISnapshotStream() {
      this._uiSnapshotStreamer?.stop();
      this._uiSnapshotStreamer = void 0;
      this._pendingUISnapshot = void 0;
    }
    _sendUISnapshot(snapshot) {
      const data = {
        tree: snapshot
      };
      this._sendMessage(new (0, $c0d10c4690969999$export$69aa9ab0334b212)((0, $c0d10c4690969999$export$38b3db05cbf0e240).UI_SNAPSHOT, data));
    }
    _flushPendingUISnapshot() {
      if (!this._pendingUISnapshot || this.state !== "ready") return;
      const snapshot = this._pendingUISnapshot;
      this._pendingUISnapshot = void 0;
      this._sendUISnapshot(snapshot);
    }
    /**
     * Ask the server to cancel an in-flight UI job group.
     *
     * @param jobId - Shared job identifier of the group to cancel.
     * @param reason - Optional human-readable reason logged on the server.
     */
    cancelUIJobGroup(jobId, reason) {
      const payload = {
        job_id: jobId
      };
      if (reason !== void 0) payload.reason = reason;
      this._sendMessage(new (0, $c0d10c4690969999$export$69aa9ab0334b212)((0, $c0d10c4690969999$export$38b3db05cbf0e240).UI_CANCEL_JOB_GROUP, payload));
    }
    /**
     * Directly send a message to the bot via the transport.
     * Wait for and return the response.
     * @param msgType - a string representing the message type
     * @param data - a dictionary of data to send with the message
     * @param timeout - optional timeout in milliseconds for the response
     */
    async sendClientRequest(msgType, data, timeout) {
      const msgData = {
        t: msgType,
        d: data
      };
      const response = await this._messageDispatcher.dispatch(msgData, (0, $c0d10c4690969999$export$38b3db05cbf0e240).CLIENT_MESSAGE, timeout);
      const ret_data = response.data;
      return ret_data.d;
    }
    registerFunctionCallHandler(functionName, callback) {
      this._functionCallCallbacks[functionName] = callback;
    }
    unregisterFunctionCallHandler(functionName) {
      delete this._functionCallCallbacks[functionName];
    }
    unregisterAllFunctionCallHandlers() {
      this._functionCallCallbacks = {};
    }
    async appendToContext(context) {
      (0, $e0900798b6cc045b$export$af88d00dbe7f521).warn("appendToContext() is deprecated. Use sendText() instead.");
      await this._sendMessage(new (0, $c0d10c4690969999$export$69aa9ab0334b212)((0, $c0d10c4690969999$export$38b3db05cbf0e240).APPEND_TO_CONTEXT, {
        role: context.role,
        content: context.content,
        run_immediately: context.run_immediately
      }));
      return true;
    }
    /**
     * Sends text to the bot as if the user typed it.
     *
     * @returns The id of the send-text message. A bot of RTVI 2.2.0 or later
     * with user input turned on acknowledges it with a `user-input` message of
     * type `chat` that carries this id as `msg_id`.
     */
    async sendText(content, options = {}) {
      const message = new (0, $c0d10c4690969999$export$69aa9ab0334b212)((0, $c0d10c4690969999$export$38b3db05cbf0e240).SEND_TEXT, {
        content,
        options
      });
      await this._sendMessage(message);
      return message.id;
    }
    async sendFile(file, content, options = {}) {
      this._assertBotSupportsSendFile();
      const rawMime = file instanceof File ? file.type : file.format.toLowerCase();
      const mimeType = rawMime in (0, $c0d10c4690969999$export$bd91f890380b07f1) ? (0, $c0d10c4690969999$export$bd91f890380b07f1)[rawMime] : rawMime;
      const resolved = file instanceof File ? await this._resolveBrowserFile(file, mimeType) : await this._resolveRTVIFile(file, mimeType);
      await this._sendMessage(new (0, $c0d10c4690969999$export$69aa9ab0334b212)((0, $c0d10c4690969999$export$38b3db05cbf0e240).SEND_FILE, {
        file: resolved,
        content,
        options
      }));
    }
    _assertBotSupportsSendFile() {
      if (this._botVersion[0] < 2 || this._botVersion[0] === 2 && this._botVersion[1] < 2) throw new $db6391dc7d757577$export$bd0820eb8444fcd9("sendFile", "bot", "requires RTVI protocol 2.2.0+");
    }
    _resolveBrowserFile(file, mimeType) {
      const estimatedEncodedSize = Math.ceil(file.size * 1.37) + 1e3;
      if (estimatedEncodedSize > this._transport.maxMessageSize) return this._uploadFile(file);
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new $db6391dc7d757577$export$59b4786f333aac02("Could not read file data"));
        reader.onload = async (e) => {
          try {
            if (!e.target?.result) throw new $db6391dc7d757577$export$59b4786f333aac02("Could not read file data");
            const dataUrl = e.target.result;
            const base64Data = dataUrl.split(",")[1] ?? dataUrl;
            resolve({
              name: file.name,
              format: mimeType,
              source: {
                type: "bytes",
                bytes: base64Data
              }
            });
          } catch (err) {
            reject(err);
          }
        };
        reader.readAsDataURL(file);
      });
    }
    async _resolveRTVIFile(file, mimeType) {
      const normalized = {
        ...file,
        format: mimeType
      };
      if (normalized.source.type !== "bytes") return normalized;
      const estimatedSize = normalized.source.bytes.length + 1e3;
      if (estimatedSize <= this._transport.maxMessageSize) return normalized;
      const byteString = atob(normalized.source.bytes.split(",")[1] || normalized.source.bytes);
      const ab = new ArrayBuffer(byteString.length);
      const ia = new Uint8Array(ab);
      for (let i = 0; i < byteString.length; i++) ia[i] = byteString.charCodeAt(i);
      const blob = new Blob([
        ab
      ], {
        type: mimeType
      });
      const uploadable = new File([
        blob
      ], file.name || "uploaded_file", {
        type: mimeType
      });
      return this._uploadFile(uploadable);
    }
    /**
     * Parse the file-upload endpoint advertised by the start-bot response,
     * tolerating both the camelCase key the pipecat runner and Pipecat Cloud
     * return and a snake_case variant. Not part of the RTVI contract — a
     * backend that doesn't support uploads simply doesn't advertise one.
     */
    get _advertisedFileUploadUrl() {
      const response = this._transport.startBotResponse;
      if (!response || typeof response !== "object") return void 0;
      const record = response;
      const url = record.fileUploadUrl ?? record.file_upload_url;
      return typeof url === "string" ? url : void 0;
    }
    /**
     * Upload a file to the uploads endpoint the start-bot response advertised
     * or, failing that, the fileUploadEndpoint client option. Called by
     * sendFile() when a file is too large to send inline; the returned
     * RTVIFile carries the url source the send-file message then uses.
     * @param file - The File to upload
     * @returns Promise resolving to RTVIFile with name, format, and FileUrl source
     */
    async _uploadFile(file) {
      const endpoint = this._advertisedFileUploadUrl ?? this._options.fileUploadEndpoint;
      if (!endpoint) throw new $db6391dc7d757577$export$59b4786f333aac02("Unable to determine upload URL: the start-bot response did not advertise a fileUploadUrl and no fileUploadEndpoint is set in PipecatClientOptions (file uploads may be disabled on the server)");
      const startBotParams = this._transport.startBotParams;
      let headers;
      let timeout;
      let base;
      if (startBotParams) {
        timeout = startBotParams.timeout;
        if (typeof Request !== "undefined" && startBotParams.endpoint instanceof Request) {
          headers = new Headers(startBotParams.endpoint.headers);
          base = startBotParams.endpoint.url;
        } else {
          headers = startBotParams.headers;
          base = startBotParams.endpoint?.toString();
        }
      }
      let uploadUrl;
      try {
        uploadUrl = new URL(endpoint, base).toString();
      } catch {
        throw new $db6391dc7d757577$export$59b4786f333aac02(`Unable to resolve upload URL "${endpoint}"` + (base ? ` against "${base}"` : " without a startBot endpoint"));
      }
      const formData = new FormData();
      formData.append("file", file);
      const request = new Request(uploadUrl, {
        method: "POST",
        mode: "cors",
        body: formData,
        headers: headers ? Object.fromEntries(headers.entries()) : void 0
      });
      const response = await (0, $d0e914667cc5346b$export$699251e5611cc6db)({
        endpoint: request,
        timeout
      }, this._abortController);
      return response;
    }
    /**
     * Disconnects the bot, but keeps the session alive
     */
    disconnectBot() {
      this._sendMessage(new (0, $c0d10c4690969999$export$69aa9ab0334b212)((0, $c0d10c4690969999$export$38b3db05cbf0e240).DISCONNECT_BOT, {}));
    }
    handleMessage(ev) {
      (0, $e0900798b6cc045b$export$af88d00dbe7f521).debug("[RTVI Message]", ev);
      switch (ev.type) {
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).BOT_READY: {
          const data = ev.data;
          const botVersion = data.version ? data.version.split(".").map(Number) : [
            0,
            0,
            0
          ];
          this._botVersion = botVersion;
          this._setBotCapabilities(data.capabilities);
          (0, $e0900798b6cc045b$export$af88d00dbe7f521).debug(`[Pipecat Client] Bot is ready. Version: ${data.version}`);
          if (this._botVersion[0] < 2) (0, $e0900798b6cc045b$export$af88d00dbe7f521).warn(`[Pipecat Client] Bot protocol version ${data.version} is older than this client (${0, $c0d10c4690969999$export$7bdaf0e0d661a8f5}). Compatibility issues may occur.`);
          this._pendingConnection?.resolve(ev.data);
          this._options.callbacks?.onBotReady?.(ev.data);
          break;
        }
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).ERROR:
          this._options.callbacks?.onError?.(ev);
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).SERVER_RESPONSE:
          this._messageDispatcher.resolve(ev);
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).ERROR_RESPONSE: {
          const resp = this._messageDispatcher.reject(ev);
          this._options.callbacks?.onMessageError?.(resp);
          break;
        }
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).USER_STARTED_SPEAKING:
          this._options.callbacks?.onUserStartedSpeaking?.();
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).USER_STOPPED_SPEAKING:
          this._options.callbacks?.onUserStoppedSpeaking?.();
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).BOT_STARTED_SPEAKING:
          this._options.callbacks?.onBotStartedSpeaking?.();
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).BOT_STOPPED_SPEAKING:
          this._options.callbacks?.onBotStoppedSpeaking?.();
          this._setBotDelivery(null);
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).BOT_INTERRUPTED:
          this._options.callbacks?.onBotInterrupted?.();
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).USER_MUTE_STARTED:
          this._options.callbacks?.onUserMuteStarted?.();
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).USER_MUTE_STOPPED:
          this._options.callbacks?.onUserMuteStopped?.();
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).USER_TRANSCRIPTION: {
          const TranscriptData = ev.data;
          this._options.callbacks?.onUserTranscript?.(TranscriptData);
          break;
        }
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).USER_LLM_TEXT: {
          const llmTextData = ev.data;
          this._options.callbacks?.onUserLlmText?.(llmTextData);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).UserLlmText, llmTextData);
          break;
        }
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).USER_INPUT:
          this._options.callbacks?.onUserInput?.(ev.data);
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).BOT_OUTPUT: {
          const data = ev.data;
          const outputType = data.output_type ?? data.text_type ?? data.aggregated_by;
          data.output_type ?? (data.output_type = outputType);
          data.text_type ?? (data.text_type = outputType);
          data.aggregated_by ?? (data.aggregated_by = outputType);
          this._options.callbacks?.onBotOutput?.(data);
          this._reportBotExpression(data);
          if (data.delivery) this._setBotDelivery(data.delivery);
          break;
        }
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).BOT_TRANSCRIPTION:
          this._options.callbacks?.onBotTranscript?.(ev.data);
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).BOT_LLM_TEXT:
          this._options.callbacks?.onBotLlmText?.(ev.data);
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).BOT_LLM_STARTED:
          this._options.callbacks?.onBotLlmStarted?.();
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).BOT_LLM_STOPPED:
          this._options.callbacks?.onBotLlmStopped?.();
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).BOT_TTS_TEXT:
          this._options.callbacks?.onBotTtsText?.(ev.data);
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).BOT_TTS_STARTED:
          this._options.callbacks?.onBotTtsStarted?.();
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).BOT_TTS_STOPPED:
          this._options.callbacks?.onBotTtsStopped?.();
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).VAD_USER_STARTED_SPEAKING:
          this._options.callbacks?.onVadUserStartedSpeaking?.();
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).VAD_USER_STOPPED_SPEAKING:
          this._options.callbacks?.onVadUserStoppedSpeaking?.();
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).USER_AUDIO_LEVEL:
          this._options.callbacks?.onServerUserAudioLevel?.(ev.data);
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).BOT_AUDIO_LEVEL:
          this._options.callbacks?.onServerBotAudioLevel?.(ev.data);
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).SYSTEM_LOG:
          this._options.callbacks?.onSystemLog?.(ev.data);
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).BOT_LLM_MARKER:
          this._options.callbacks?.onBotLlmMarker?.(ev.data);
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).STT_RAW_TEXT:
          this._options.callbacks?.onSttRawText?.(ev.data);
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).LLM_RAW_TEXT:
          this._options.callbacks?.onLlmRawText?.(ev.data);
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).TTS_RAW_TEXT:
          this._options.callbacks?.onTtsRawText?.(ev.data);
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).METRICS:
          this._options.callbacks?.onMetrics?.(ev.data);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).Metrics, ev.data);
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).SERVER_MESSAGE:
          this._options.callbacks?.onServerMessage?.(ev.data);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).ServerMessage, ev.data);
          break;
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).UI_COMMAND: {
          const data = ev.data;
          this._options.callbacks?.onUICommand?.(data);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).UICommand, data);
          break;
        }
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).UI_JOB_GROUP: {
          const data = ev.data;
          this._options.callbacks?.onUIJobGroup?.(data);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).UIJobGroup, data);
          break;
        }
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).FLOW_NODE_ENTERED: {
          const data = ev.data;
          this._flowNode = data;
          this._options.callbacks?.onFlowNodeEntered?.(data);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).FlowNodeEntered, data);
          break;
        }
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).LLM_FUNCTION_CALL_STARTED: {
          const data = ev.data;
          this._options.callbacks?.onLLMFunctionCallStarted?.(data);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).LLMFunctionCallStarted, data);
          break;
        }
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).LLM_FUNCTION_CALL_IN_PROGRESS: {
          const data = ev.data;
          this._maybeTriggerFunctionCallCallback(data);
          this._options.callbacks?.onLLMFunctionCallInProgress?.(data);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).LLMFunctionCallInProgress, data);
          break;
        }
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).LLM_FUNCTION_CALL_STOPPED: {
          const data = ev.data;
          this._options.callbacks?.onLLMFunctionCallStopped?.(data);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).LLMFunctionCallStopped, data);
          break;
        }
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).LLM_FUNCTION_CALL: {
          const data = ev.data;
          const inProgressData = {
            function_name: data.function_name,
            tool_call_id: data.tool_call_id,
            arguments: data.args
          };
          this._maybeTriggerFunctionCallCallback(inProgressData);
          if (this._options.callbacks?.onLLMFunctionCall) {
            if (!this._llmFunctionCallWarned) {
              (0, $e0900798b6cc045b$export$af88d00dbe7f521).warn("[Pipecat Client] onLLMFunctionCall is deprecated. Please use onLLMFunctionCallInProgress instead.");
              this._llmFunctionCallWarned = true;
            }
          }
          this._options.callbacks?.onLLMFunctionCall?.(data);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).LLMFunctionCall, data);
          break;
        }
        case (0, $c0d10c4690969999$export$38b3db05cbf0e240).BOT_LLM_SEARCH_RESPONSE: {
          const data = ev.data;
          this._options.callbacks?.onBotLlmSearchResponse?.(data);
          this.emit((0, $c1b4da4af54f4fa1$export$6b4624d233c61fcb).BotLlmSearchResponse, data);
          break;
        }
        default:
          (0, $e0900798b6cc045b$export$af88d00dbe7f521).debug("[Pipecat Client] Unrecognized message type", ev.type);
          break;
      }
    }
    _maybeTriggerFunctionCallCallback(data) {
      if (!data.function_name) return;
      const fc = this._functionCallCallbacks[data.function_name];
      if (fc) {
        const params = {
          functionName: data.function_name ?? "",
          arguments: data.arguments ?? {}
        };
        fc(params).then((result) => {
          if (result == void 0) return;
          this._sendMessage(new (0, $c0d10c4690969999$export$69aa9ab0334b212)((0, $c0d10c4690969999$export$38b3db05cbf0e240).LLM_FUNCTION_CALL_RESULT, {
            function_name: data.function_name,
            tool_call_id: data.tool_call_id,
            arguments: data.arguments ?? {},
            result
          }));
        }).catch((error) => {
          (0, $e0900798b6cc045b$export$af88d00dbe7f521).error("Error in function call callback", error);
        });
      }
    }
  };
  $364c127d152b1085$var$__decorate([
    (0, $c68ef2498d1a7177$export$ebc0d747cf8770bc)
  ], $364c127d152b1085$export$8f7f86a77535f7a3.prototype, "startBot", null);
  $364c127d152b1085$var$__decorate([
    (0, $c68ef2498d1a7177$export$ebc0d747cf8770bc)
  ], $364c127d152b1085$export$8f7f86a77535f7a3.prototype, "connect", null);
  $364c127d152b1085$var$__decorate([
    (0, $c68ef2498d1a7177$export$ebc0d747cf8770bc)
  ], $364c127d152b1085$export$8f7f86a77535f7a3.prototype, "startBotAndConnect", null);
  $364c127d152b1085$var$__decorate([
    (0, $c68ef2498d1a7177$export$f1586721024c4dab)
  ], $364c127d152b1085$export$8f7f86a77535f7a3.prototype, "sendClientMessage", null);
  $364c127d152b1085$var$__decorate([
    (0, $c68ef2498d1a7177$export$f1586721024c4dab)
  ], $364c127d152b1085$export$8f7f86a77535f7a3.prototype, "sendUIEvent", null);
  $364c127d152b1085$var$__decorate([
    (0, $c68ef2498d1a7177$export$f1586721024c4dab)
  ], $364c127d152b1085$export$8f7f86a77535f7a3.prototype, "sendDTMF", null);
  $364c127d152b1085$var$__decorate([
    (0, $c68ef2498d1a7177$export$f1586721024c4dab)
  ], $364c127d152b1085$export$8f7f86a77535f7a3.prototype, "cancelUIJobGroup", null);
  $364c127d152b1085$var$__decorate([
    (0, $c68ef2498d1a7177$export$f1586721024c4dab)
  ], $364c127d152b1085$export$8f7f86a77535f7a3.prototype, "sendClientRequest", null);
  $364c127d152b1085$var$__decorate([
    (0, $c68ef2498d1a7177$export$f1586721024c4dab)
  ], $364c127d152b1085$export$8f7f86a77535f7a3.prototype, "appendToContext", null);
  $364c127d152b1085$var$__decorate([
    (0, $c68ef2498d1a7177$export$f1586721024c4dab)
  ], $364c127d152b1085$export$8f7f86a77535f7a3.prototype, "sendText", null);
  $364c127d152b1085$var$__decorate([
    (0, $c68ef2498d1a7177$export$f1586721024c4dab)
  ], $364c127d152b1085$export$8f7f86a77535f7a3.prototype, "sendFile", null);
  $364c127d152b1085$var$__decorate([
    (0, $c68ef2498d1a7177$export$f1586721024c4dab)
  ], $364c127d152b1085$export$8f7f86a77535f7a3.prototype, "disconnectBot", null);
  $parcel$exportWildcard($05fa7b586184a19c$exports, $4a4f32f44a93ea38$exports);
  $parcel$exportWildcard($05fa7b586184a19c$exports, $364c127d152b1085$exports);
  $parcel$exportWildcard($05fa7b586184a19c$exports, $769bb602511974a1$exports);
  $parcel$exportWildcard($05fa7b586184a19c$exports, $e0900798b6cc045b$exports);
  $parcel$exportWildcard($05fa7b586184a19c$exports, $d0e914667cc5346b$exports);
  $parcel$exportWildcard($05fa7b586184a19c$exports, $7ef5cee66c377f4d$exports);
  $parcel$exportWildcard($05fa7b586184a19c$exports, $dfd757760e36925b$exports);

  // node_modules/@voqalize/client-transport/dist/index.js
  var import_events2 = __toESM(require_events(), 1);
  var import_cloneDeep = __toESM(require_cloneDeep(), 1);
  function unavailable() {
    throw new Error(
      "@voqalize/client-transport does not include daily-js: build the transport with createVoqalizeTransport()"
    );
  }
  var noDaily_default = {
    createCallObject: unavailable,
    getCallInstance: unavailable,
    version: unavailable
  };
  function $parcel$export2(e, n, v, s) {
    Object.defineProperty(e, n, { get: v, set: s, enumerable: true, configurable: true });
  }
  var $90e51b630ebb9a32$export$13afda237b1c9846 = class {
    /**
    * Converts Float32Array of amplitude data to ArrayBuffer in Int16Array format
    * @param {Float32Array} float32Array
    * @returns {ArrayBuffer}
    */
    static floatTo16BitPCM(float32Array) {
      const buffer = new ArrayBuffer(float32Array.length * 2);
      const view = new DataView(buffer);
      let offset = 0;
      for (let i = 0; i < float32Array.length; i++, offset += 2) {
        let s = Math.max(-1, Math.min(1, float32Array[i]));
        view.setInt16(offset, s < 0 ? s * 32768 : s * 32767, true);
      }
      return buffer;
    }
    /**
    * Concatenates two ArrayBuffers
    * @param {ArrayBuffer} leftBuffer
    * @param {ArrayBuffer} rightBuffer
    * @returns {ArrayBuffer}
    */
    static mergeBuffers(leftBuffer, rightBuffer) {
      const tmpArray = new Uint8Array(leftBuffer.byteLength + rightBuffer.byteLength);
      tmpArray.set(new Uint8Array(leftBuffer), 0);
      tmpArray.set(new Uint8Array(rightBuffer), leftBuffer.byteLength);
      return tmpArray.buffer;
    }
    /**
    * Packs data into an Int16 format
    * @private
    * @param {number} size 0 = 1x Int16, 1 = 2x Int16
    * @param {number} arg value to pack
    * @returns
    */
    _packData(size, arg) {
      return [
        new Uint8Array([
          arg,
          arg >> 8
        ]),
        new Uint8Array([
          arg,
          arg >> 8,
          arg >> 16,
          arg >> 24
        ])
      ][size];
    }
    /**
    * Packs audio into "audio/wav" Blob
    * @param {number} sampleRate
    * @param {{bitsPerSample: number, channels: Array<Float32Array>, data: Int16Array}} audio
    * @returns {WavPackerAudioType}
    */
    pack(sampleRate, audio2) {
      if (!audio2?.bitsPerSample) throw new Error(`Missing "bitsPerSample"`);
      else if (!audio2?.channels) throw new Error(`Missing "channels"`);
      else if (!audio2?.data) throw new Error(`Missing "data"`);
      const { bitsPerSample, channels, data } = audio2;
      const output = [
        // Header
        "RIFF",
        this._packData(1, 52),
        "WAVE",
        // chunk 1
        "fmt ",
        this._packData(1, 16),
        this._packData(0, 1),
        this._packData(0, channels.length),
        this._packData(1, sampleRate),
        this._packData(1, sampleRate * channels.length * bitsPerSample / 8),
        this._packData(0, channels.length * bitsPerSample / 8),
        this._packData(0, bitsPerSample),
        // chunk 2
        "data",
        this._packData(1, channels[0].length * channels.length * bitsPerSample / 8),
        data
      ];
      const blob = new Blob(output, {
        type: "audio/mpeg"
      });
      const url = URL.createObjectURL(blob);
      return {
        blob,
        url,
        channelCount: channels.length,
        sampleRate,
        duration: data.byteLength / (channels.length * sampleRate * 2)
      };
    }
  };
  globalThis.WavPacker = $90e51b630ebb9a32$export$13afda237b1c9846;
  var $25b1294e29240c0a$var$octave8Frequencies = [
    4186.01,
    4434.92,
    4698.63,
    4978.03,
    5274.04,
    5587.65,
    5919.91,
    6271.93,
    6644.88,
    7040,
    7458.62,
    7902.13
  ];
  var $25b1294e29240c0a$var$octave8FrequencyLabels = [
    "C",
    "C#",
    "D",
    "D#",
    "E",
    "F",
    "F#",
    "G",
    "G#",
    "A",
    "A#",
    "B"
  ];
  var $25b1294e29240c0a$export$776c63898ae5b636 = [];
  var $25b1294e29240c0a$export$facd167cc27ea9b0 = [];
  for (let i = 1; i <= 8; i++) for (let f = 0; f < $25b1294e29240c0a$var$octave8Frequencies.length; f++) {
    const freq = $25b1294e29240c0a$var$octave8Frequencies[f];
    $25b1294e29240c0a$export$776c63898ae5b636.push(freq / Math.pow(2, 8 - i));
    $25b1294e29240c0a$export$facd167cc27ea9b0.push($25b1294e29240c0a$var$octave8FrequencyLabels[f] + i);
  }
  var $25b1294e29240c0a$var$voiceFrequencyRange = [
    32,
    2e3
  ];
  var $25b1294e29240c0a$export$dbc1581ed2cfa183 = $25b1294e29240c0a$export$776c63898ae5b636.filter((_, i) => {
    return $25b1294e29240c0a$export$776c63898ae5b636[i] > $25b1294e29240c0a$var$voiceFrequencyRange[0] && $25b1294e29240c0a$export$776c63898ae5b636[i] < $25b1294e29240c0a$var$voiceFrequencyRange[1];
  });
  var $25b1294e29240c0a$export$30a6f2881311088f = $25b1294e29240c0a$export$facd167cc27ea9b0.filter((_, i) => {
    return $25b1294e29240c0a$export$776c63898ae5b636[i] > $25b1294e29240c0a$var$voiceFrequencyRange[0] && $25b1294e29240c0a$export$776c63898ae5b636[i] < $25b1294e29240c0a$var$voiceFrequencyRange[1];
  });
  var $4aa7d69f60688511$export$2c3136da0bf130f9 = class _$4aa7d69f60688511$export$2c3136da0bf130f9 {
    /**
    * Retrieves frequency domain data from an AnalyserNode adjusted to a decibel range
    * returns human-readable formatting and labels
    * @param {AnalyserNode} analyser
    * @param {number} sampleRate
    * @param {Float32Array} [fftResult]
    * @param {"frequency"|"music"|"voice"} [analysisType]
    * @param {number} [minDecibels] default -100
    * @param {number} [maxDecibels] default -30
    * @returns {AudioAnalysisOutputType}
    */
    static getFrequencies(analyser, sampleRate, fftResult, analysisType = "frequency", minDecibels = -100, maxDecibels = -30) {
      if (!fftResult) {
        fftResult = new Float32Array(analyser.frequencyBinCount);
        analyser.getFloatFrequencyData(fftResult);
      }
      const nyquistFrequency = sampleRate / 2;
      const frequencyStep = 1 / fftResult.length * nyquistFrequency;
      let outputValues;
      let frequencies;
      let labels;
      if (analysisType === "music" || analysisType === "voice") {
        const useFrequencies = analysisType === "voice" ? $25b1294e29240c0a$export$dbc1581ed2cfa183 : $25b1294e29240c0a$export$776c63898ae5b636;
        const aggregateOutput = Array(useFrequencies.length).fill(minDecibels);
        for (let i = 0; i < fftResult.length; i++) {
          const frequency = i * frequencyStep;
          const amplitude = fftResult[i];
          for (let n = useFrequencies.length - 1; n >= 0; n--) if (frequency > useFrequencies[n]) {
            aggregateOutput[n] = Math.max(aggregateOutput[n], amplitude);
            break;
          }
        }
        outputValues = aggregateOutput;
        frequencies = analysisType === "voice" ? $25b1294e29240c0a$export$dbc1581ed2cfa183 : $25b1294e29240c0a$export$776c63898ae5b636;
        labels = analysisType === "voice" ? $25b1294e29240c0a$export$30a6f2881311088f : $25b1294e29240c0a$export$facd167cc27ea9b0;
      } else {
        outputValues = Array.from(fftResult);
        frequencies = outputValues.map((_, i) => frequencyStep * i);
        labels = frequencies.map((f) => `${f.toFixed(2)} Hz`);
      }
      const normalizedOutput = outputValues.map((v) => {
        return Math.max(0, Math.min((v - minDecibels) / (maxDecibels - minDecibels), 1));
      });
      const values = new Float32Array(normalizedOutput);
      return {
        values,
        frequencies,
        labels
      };
    }
    /**
    * Creates a new AudioAnalysis instance for an HTMLAudioElement
    * @param {HTMLAudioElement} audioElement
    * @param {AudioBuffer|null} [audioBuffer] If provided, will cache all frequency domain data from the buffer
    * @returns {AudioAnalysis}
    */
    constructor(audioElement, audioBuffer = null) {
      this.fftResults = [];
      if (audioBuffer) {
        const { length, sampleRate } = audioBuffer;
        const offlineAudioContext = new OfflineAudioContext({
          length,
          sampleRate
        });
        const source = offlineAudioContext.createBufferSource();
        source.buffer = audioBuffer;
        const analyser = offlineAudioContext.createAnalyser();
        analyser.fftSize = 8192;
        analyser.smoothingTimeConstant = 0.1;
        source.connect(analyser);
        const renderQuantumInSeconds = 1 / 60;
        const durationInSeconds = length / sampleRate;
        const analyze = (index) => {
          const suspendTime = renderQuantumInSeconds * index;
          if (suspendTime < durationInSeconds) offlineAudioContext.suspend(suspendTime).then(() => {
            const fftResult = new Float32Array(analyser.frequencyBinCount);
            analyser.getFloatFrequencyData(fftResult);
            this.fftResults.push(fftResult);
            analyze(index + 1);
          });
          if (index === 1) offlineAudioContext.startRendering();
          else offlineAudioContext.resume();
        };
        source.start(0);
        analyze(1);
        this.audio = audioElement;
        this.context = offlineAudioContext;
        this.analyser = analyser;
        this.sampleRate = sampleRate;
        this.audioBuffer = audioBuffer;
      } else {
        const audioContext = new AudioContext();
        const track = audioContext.createMediaElementSource(audioElement);
        const analyser = audioContext.createAnalyser();
        analyser.fftSize = 8192;
        analyser.smoothingTimeConstant = 0.1;
        track.connect(analyser);
        analyser.connect(audioContext.destination);
        this.audio = audioElement;
        this.context = audioContext;
        this.analyser = analyser;
        this.sampleRate = this.context.sampleRate;
        this.audioBuffer = null;
      }
    }
    /**
    * Gets the current frequency domain data from the playing audio track
    * @param {"frequency"|"music"|"voice"} [analysisType]
    * @param {number} [minDecibels] default -100
    * @param {number} [maxDecibels] default -30
    * @returns {AudioAnalysisOutputType}
    */
    getFrequencies(analysisType = "frequency", minDecibels = -100, maxDecibels = -30) {
      let fftResult = null;
      if (this.audioBuffer && this.fftResults.length) {
        const pct = this.audio.currentTime / this.audio.duration;
        const index = Math.min(pct * this.fftResults.length | 0, this.fftResults.length - 1);
        fftResult = this.fftResults[index];
      }
      return _$4aa7d69f60688511$export$2c3136da0bf130f9.getFrequencies(this.analyser, this.sampleRate, fftResult, analysisType, minDecibels, maxDecibels);
    }
    /**
    * Resume the internal AudioContext if it was suspended due to the lack of
    * user interaction when the AudioAnalysis was instantiated.
    * @returns {Promise<true>}
    */
    async resumeIfSuspended() {
      if (this.context.state === "suspended") await this.context.resume();
      return true;
    }
  };
  globalThis.AudioAnalysis = $4aa7d69f60688511$export$2c3136da0bf130f9;
  var $a2a1b43080b222e4$export$50b76700e2b15e9 = `
class StreamProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.hasStarted = false;
    this.hasInterrupted = false;
    this.outputBuffers = [];
    this.bufferLength = 128;
    this.write = { buffer: new Float32Array(this.bufferLength), trackId: null };
    this.writeOffset = 0;
    this.trackSampleOffsets = {};
    this.port.onmessage = (event) => {
      if (event.data) {
        const payload = event.data;
        if (payload.event === 'write') {
          const int16Array = payload.buffer;
          const float32Array = new Float32Array(int16Array.length);
          for (let i = 0; i < int16Array.length; i++) {
            float32Array[i] = int16Array[i] / 0x8000; // Convert Int16 to Float32
          }
          this.writeData(float32Array, payload.trackId);
        } else if (
          payload.event === 'offset' ||
          payload.event === 'interrupt'
        ) {
          const requestId = payload.requestId;
          const trackId = this.write.trackId;
          const offset = this.trackSampleOffsets[trackId] || 0;
          this.port.postMessage({
            event: 'offset',
            requestId,
            trackId,
            offset,
          });
          if (payload.event === 'interrupt') {
            this.hasInterrupted = true;
          }
        } else {
          throw new Error(\`Unhandled event "\${payload.event}"\`);
        }
      }
    };
  }

  writeData(float32Array, trackId = null) {
    let { buffer } = this.write;
    let offset = this.writeOffset;
    for (let i = 0; i < float32Array.length; i++) {
      buffer[offset++] = float32Array[i];
      if (offset >= buffer.length) {
        this.outputBuffers.push(this.write);
        this.write = { buffer: new Float32Array(this.bufferLength), trackId };
        buffer = this.write.buffer;
        offset = 0;
      }
    }
    this.writeOffset = offset;
    return true;
  }

  process(inputs, outputs, parameters) {
    const output = outputs[0];
    const outputChannelData = output[0];
    const outputBuffers = this.outputBuffers;
    if (this.hasInterrupted) {
      this.port.postMessage({ event: 'stop' });
      return false;
    } else if (outputBuffers.length) {
      this.hasStarted = true;
      const { buffer, trackId } = outputBuffers.shift();
      for (let i = 0; i < outputChannelData.length; i++) {
        outputChannelData[i] = buffer[i] || 0;
      }
      if (trackId) {
        this.trackSampleOffsets[trackId] =
          this.trackSampleOffsets[trackId] || 0;
        this.trackSampleOffsets[trackId] += buffer.length;
      }
      return true;
    } else if (this.hasStarted) {
      this.port.postMessage({ event: 'stop' });
      return false;
    } else {
      return true;
    }
  }
}

registerProcessor('stream_processor', StreamProcessor);
`;
  var $a2a1b43080b222e4$var$script = new Blob([
    $a2a1b43080b222e4$export$50b76700e2b15e9
  ], {
    type: "application/javascript"
  });
  var $a2a1b43080b222e4$var$src = URL.createObjectURL($a2a1b43080b222e4$var$script);
  var $a2a1b43080b222e4$export$bfa8c596114d74df = $a2a1b43080b222e4$var$src;
  var $17ba052b4c7c2439$export$9698d62c78b8f366 = class {
    /**
    * Creates a new WavStreamPlayer instance
    * @param {{sampleRate?: number}} options
    * @returns {WavStreamPlayer}
    */
    constructor({ sampleRate = 44100 } = {}) {
      this.scriptSrc = $a2a1b43080b222e4$export$bfa8c596114d74df;
      this.sampleRate = sampleRate;
      this.context = null;
      this.stream = null;
      this.analyser = null;
      this.trackSampleOffsets = {};
      this.interruptedTrackIds = {};
    }
    /**
    * Connects the audio context and enables output to speakers
    * @returns {Promise<true>}
    */
    async connect() {
      this.context = new AudioContext({
        sampleRate: this.sampleRate
      });
      if (this._speakerID) this.context.setSinkId(this._speakerID);
      if (this.context.state === "suspended") await this.context.resume();
      try {
        await this.context.audioWorklet.addModule(this.scriptSrc);
      } catch (e) {
        console.error(e);
        throw new Error(`Could not add audioWorklet module: ${this.scriptSrc}`);
      }
      const analyser = this.context.createAnalyser();
      analyser.fftSize = 8192;
      analyser.smoothingTimeConstant = 0.1;
      this.analyser = analyser;
      return true;
    }
    /**
    * Gets the current frequency domain data from the playing track
    * @param {"frequency"|"music"|"voice"} [analysisType]
    * @param {number} [minDecibels] default -100
    * @param {number} [maxDecibels] default -30
    * @returns {import('./analysis/audio_analysis.js').AudioAnalysisOutputType}
    */
    getFrequencies(analysisType = "frequency", minDecibels = -100, maxDecibels = -30) {
      if (!this.analyser) throw new Error("Not connected, please call .connect() first");
      return $4aa7d69f60688511$export$2c3136da0bf130f9.getFrequencies(this.analyser, this.sampleRate, null, analysisType, minDecibels, maxDecibels);
    }
    /**
    * @param {string} speaker deviceId
    */
    async updateSpeaker(speaker) {
      const _prevSpeaker = this._speakerID;
      this._speakerID = speaker;
      if (this.context) try {
        if (speaker === "default") await this.context.setSinkId();
        else await this.context.setSinkId(speaker);
      } catch (e) {
        console.error(`Could not set sinkId to ${speaker}: ${e}`);
        this._speakerID = _prevSpeaker;
      }
    }
    /**
    * Starts audio streaming
    * @private
    * @returns {Promise<true>}
    */
    _start() {
      const streamNode = new AudioWorkletNode(this.context, "stream_processor");
      streamNode.connect(this.context.destination);
      streamNode.port.onmessage = (e) => {
        const { event } = e.data;
        if (event === "stop") {
          streamNode.disconnect();
          this.stream = null;
        } else if (event === "offset") {
          const { requestId, trackId, offset } = e.data;
          const currentTime = offset / this.sampleRate;
          this.trackSampleOffsets[requestId] = {
            trackId,
            offset,
            currentTime
          };
        }
      };
      this.analyser.disconnect();
      streamNode.connect(this.analyser);
      this.stream = streamNode;
      return true;
    }
    /**
    * Adds 16BitPCM data to the currently playing audio stream
    * You can add chunks beyond the current play point and they will be queued for play
    * @param {ArrayBuffer|Int16Array} arrayBuffer
    * @param {string} [trackId]
    * @returns {Int16Array}
    */
    add16BitPCM(arrayBuffer, trackId = "default") {
      if (typeof trackId !== "string") throw new Error(`trackId must be a string`);
      else if (this.interruptedTrackIds[trackId]) return;
      if (!this.stream) this._start();
      let buffer;
      if (arrayBuffer instanceof Int16Array) buffer = arrayBuffer;
      else if (arrayBuffer instanceof ArrayBuffer) buffer = new Int16Array(arrayBuffer);
      else throw new Error(`argument must be Int16Array or ArrayBuffer`);
      this.stream.port.postMessage({
        event: "write",
        buffer,
        trackId
      });
      return buffer;
    }
    /**
    * Gets the offset (sample count) of the currently playing stream
    * @param {boolean} [interrupt]
    * @returns {{trackId: string|null, offset: number, currentTime: number}}
    */
    async getTrackSampleOffset(interrupt = false) {
      if (!this.stream) return null;
      const requestId = crypto.randomUUID();
      this.stream.port.postMessage({
        event: interrupt ? "interrupt" : "offset",
        requestId
      });
      let trackSampleOffset;
      while (!trackSampleOffset) {
        trackSampleOffset = this.trackSampleOffsets[requestId];
        await new Promise((r) => setTimeout(() => r(), 1));
      }
      const { trackId } = trackSampleOffset;
      if (interrupt && trackId) this.interruptedTrackIds[trackId] = true;
      return trackSampleOffset;
    }
    /**
    * Strips the current stream and returns the sample offset of the audio
    * @param {boolean} [interrupt]
    * @returns {{trackId: string|null, offset: number, currentTime: number}}
    */
    async interrupt() {
      return this.getTrackSampleOffset(true);
    }
  };
  globalThis.WavStreamPlayer = $17ba052b4c7c2439$export$9698d62c78b8f366;
  var $a1f3ec78ca8ae68d$var$AudioProcessorWorklet = `
class AudioProcessor extends AudioWorkletProcessor {

  constructor() {
    super();
    this.port.onmessage = this.receive.bind(this);
    this.initialize();
  }

  initialize() {
    this.foundAudio = false;
    this.recording = false;
    this.chunks = [];
  }

  /**
   * Concatenates sampled chunks into channels
   * Format is chunk[Left[], Right[]]
   */
  readChannelData(chunks, channel = -1, maxChannels = 9) {
    let channelLimit;
    if (channel !== -1) {
      if (chunks[0] && chunks[0].length - 1 < channel) {
        throw new Error(
          \`Channel \${channel} out of range: max \${chunks[0].length}\`
        );
      }
      channelLimit = channel + 1;
    } else {
      channel = 0;
      channelLimit = Math.min(chunks[0] ? chunks[0].length : 1, maxChannels);
    }
    const channels = [];
    for (let n = channel; n < channelLimit; n++) {
      const length = chunks.reduce((sum, chunk) => {
        return sum + chunk[n].length;
      }, 0);
      const buffers = chunks.map((chunk) => chunk[n]);
      const result = new Float32Array(length);
      let offset = 0;
      for (let i = 0; i < buffers.length; i++) {
        result.set(buffers[i], offset);
        offset += buffers[i].length;
      }
      channels[n] = result;
    }
    return channels;
  }

  /**
   * Combines parallel audio data into correct format,
   * channels[Left[], Right[]] to float32Array[LRLRLRLR...]
   */
  formatAudioData(channels) {
    if (channels.length === 1) {
      // Simple case is only one channel
      const float32Array = channels[0].slice();
      const meanValues = channels[0].slice();
      return { float32Array, meanValues };
    } else {
      const float32Array = new Float32Array(
        channels[0].length * channels.length
      );
      const meanValues = new Float32Array(channels[0].length);
      for (let i = 0; i < channels[0].length; i++) {
        const offset = i * channels.length;
        let meanValue = 0;
        for (let n = 0; n < channels.length; n++) {
          float32Array[offset + n] = channels[n][i];
          meanValue += channels[n][i];
        }
        meanValues[i] = meanValue / channels.length;
      }
      return { float32Array, meanValues };
    }
  }

  /**
   * Converts 32-bit float data to 16-bit integers
   */
  floatTo16BitPCM(float32Array) {
    const buffer = new ArrayBuffer(float32Array.length * 2);
    const view = new DataView(buffer);
    let offset = 0;
    for (let i = 0; i < float32Array.length; i++, offset += 2) {
      let s = Math.max(-1, Math.min(1, float32Array[i]));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    }
    return buffer;
  }

  /**
   * Retrieves the most recent amplitude values from the audio stream
   * @param {number} channel
   */
  getValues(channel = -1) {
    const channels = this.readChannelData(this.chunks, channel);
    const { meanValues } = this.formatAudioData(channels);
    return { meanValues, channels };
  }

  /**
   * Exports chunks as an audio/wav file
   */
  export() {
    const channels = this.readChannelData(this.chunks);
    const { float32Array, meanValues } = this.formatAudioData(channels);
    const audioData = this.floatTo16BitPCM(float32Array);
    return {
      meanValues: meanValues,
      audio: {
        bitsPerSample: 16,
        channels: channels,
        data: audioData,
      },
    };
  }

  receive(e) {
    const { event, id } = e.data;
    let receiptData = {};
    switch (event) {
      case 'start':
        this.recording = true;
        break;
      case 'stop':
        this.recording = false;
        break;
      case 'clear':
        this.initialize();
        break;
      case 'export':
        receiptData = this.export();
        break;
      case 'read':
        receiptData = this.getValues();
        break;
      default:
        break;
    }
    // Always send back receipt
    this.port.postMessage({ event: 'receipt', id, data: receiptData });
  }

  sendChunk(chunk) {
    const channels = this.readChannelData([chunk]);
    const { float32Array, meanValues } = this.formatAudioData(channels);
    const rawAudioData = this.floatTo16BitPCM(float32Array);
    const monoAudioData = this.floatTo16BitPCM(meanValues);
    this.port.postMessage({
      event: 'chunk',
      data: {
        mono: monoAudioData,
        raw: rawAudioData,
      },
    });
  }

  process(inputList, outputList, parameters) {
    // Copy input to output (e.g. speakers)
    // Note that this creates choppy sounds with Mac products
    const sourceLimit = Math.min(inputList.length, outputList.length);
    for (let inputNum = 0; inputNum < sourceLimit; inputNum++) {
      const input = inputList[inputNum];
      const output = outputList[inputNum];
      const channelCount = Math.min(input.length, output.length);
      for (let channelNum = 0; channelNum < channelCount; channelNum++) {
        input[channelNum].forEach((sample, i) => {
          output[channelNum][i] = sample;
        });
      }
    }
    const inputs = inputList[0];
    // There's latency at the beginning of a stream before recording starts
    // Make sure we actually receive audio data before we start storing chunks
    let sliceIndex = 0;
    if (!this.foundAudio) {
      for (const channel of inputs) {
        sliceIndex = 0; // reset for each channel
        if (this.foundAudio) {
          break;
        }
        if (channel) {
          for (const value of channel) {
            if (value !== 0) {
              // find only one non-zero entry in any channel
              this.foundAudio = true;
              break;
            } else {
              sliceIndex++;
            }
          }
        }
      }
    }
    if (inputs && inputs[0] && this.foundAudio && this.recording) {
      // We need to copy the TypedArray, because the \`process\`
      // internals will reuse the same buffer to hold each input
      const chunk = inputs.map((input) => input.slice(sliceIndex));
      this.chunks.push(chunk);
      this.sendChunk(chunk);
    }
    return true;
  }
}

registerProcessor('audio_processor', AudioProcessor);
`;
  var $a1f3ec78ca8ae68d$var$script = new Blob([
    $a1f3ec78ca8ae68d$var$AudioProcessorWorklet
  ], {
    type: "application/javascript"
  });
  var $a1f3ec78ca8ae68d$var$src = URL.createObjectURL($a1f3ec78ca8ae68d$var$script);
  var $a1f3ec78ca8ae68d$export$1f65f50a8cbff43c = $a1f3ec78ca8ae68d$var$src;
  var $58a7d939ec2b36fc$export$439b217ca659a877 = class {
    /**
    * Create a new WavRecorder instance
    * @param {{sampleRate?: number, outputToSpeakers?: boolean, debug?: boolean}} [options]
    * @returns {WavRecorder}
    */
    constructor({ sampleRate = 44100, outputToSpeakers = false, debug = false } = {}) {
      this.scriptSrc = $a1f3ec78ca8ae68d$export$1f65f50a8cbff43c;
      this.sampleRate = sampleRate;
      this.outputToSpeakers = outputToSpeakers;
      this.debug = !!debug;
      this._deviceChangeCallback = null;
      this._deviceErrorCallback = null;
      this._devices = [];
      this.deviceSelection = null;
      this.stream = null;
      this.processor = null;
      this.source = null;
      this.node = null;
      this.recording = false;
      this._lastEventId = 0;
      this.eventReceipts = {};
      this.eventTimeout = 5e3;
      this._chunkProcessor = () => {
      };
      this._chunkProcessorSize = void 0;
      this._chunkProcessorBuffer = {
        raw: new ArrayBuffer(0),
        mono: new ArrayBuffer(0)
      };
    }
    /**
    * Decodes audio data from multiple formats to a Blob, url, Float32Array and AudioBuffer
    * @param {Blob|Float32Array|Int16Array|ArrayBuffer|number[]} audioData
    * @param {number} sampleRate
    * @param {number} fromSampleRate
    * @returns {Promise<DecodedAudioType>}
    */
    static async decode(audioData, sampleRate = 44100, fromSampleRate = -1) {
      const context = new AudioContext({
        sampleRate
      });
      let arrayBuffer;
      let blob;
      if (audioData instanceof Blob) {
        if (fromSampleRate !== -1) throw new Error(`Can not specify "fromSampleRate" when reading from Blob`);
        blob = audioData;
        arrayBuffer = await blob.arrayBuffer();
      } else if (audioData instanceof ArrayBuffer) {
        if (fromSampleRate !== -1) throw new Error(`Can not specify "fromSampleRate" when reading from ArrayBuffer`);
        arrayBuffer = audioData;
        blob = new Blob([
          arrayBuffer
        ], {
          type: "audio/wav"
        });
      } else {
        let float32Array;
        let data;
        if (audioData instanceof Int16Array) {
          data = audioData;
          float32Array = new Float32Array(audioData.length);
          for (let i = 0; i < audioData.length; i++) float32Array[i] = audioData[i] / 32768;
        } else if (audioData instanceof Float32Array) float32Array = audioData;
        else if (audioData instanceof Array) float32Array = new Float32Array(audioData);
        else throw new Error(`"audioData" must be one of: Blob, Float32Arrray, Int16Array, ArrayBuffer, Array<number>`);
        if (fromSampleRate === -1) throw new Error(`Must specify "fromSampleRate" when reading from Float32Array, In16Array or Array`);
        else if (fromSampleRate < 3e3) throw new Error(`Minimum "fromSampleRate" is 3000 (3kHz)`);
        if (!data) data = $90e51b630ebb9a32$export$13afda237b1c9846.floatTo16BitPCM(float32Array);
        const audio2 = {
          bitsPerSample: 16,
          channels: [
            float32Array
          ],
          data
        };
        const packer = new $90e51b630ebb9a32$export$13afda237b1c9846();
        const result = packer.pack(fromSampleRate, audio2);
        blob = result.blob;
        arrayBuffer = await blob.arrayBuffer();
      }
      const audioBuffer = await context.decodeAudioData(arrayBuffer);
      const values = audioBuffer.getChannelData(0);
      const url = URL.createObjectURL(blob);
      return {
        blob,
        url,
        values,
        audioBuffer
      };
    }
    /**
    * Logs data in debug mode
    * @param {...any} arguments
    * @returns {true}
    */
    log() {
      if (this.debug) this.log(...arguments);
      return true;
    }
    /**
    * Retrieves the current sampleRate for the recorder
    * @returns {number}
    */
    getSampleRate() {
      return this.sampleRate;
    }
    /**
    * Retrieves the current status of the recording
    * @returns {"ended"|"paused"|"recording"}
    */
    getStatus() {
      if (!this.processor) return "ended";
      else if (!this.recording) return "paused";
      else return "recording";
    }
    /**
    * Sends an event to the AudioWorklet
    * @private
    * @param {string} name
    * @param {{[key: string]: any}} data
    * @param {AudioWorkletNode} [_processor]
    * @returns {Promise<{[key: string]: any}>}
    */
    async _event(name, data = {}, _processor = null) {
      _processor = _processor || this.processor;
      if (!_processor) throw new Error("Can not send events without recording first");
      const message = {
        event: name,
        id: this._lastEventId++,
        data
      };
      _processor.port.postMessage(message);
      const t0 = (/* @__PURE__ */ new Date()).valueOf();
      while (!this.eventReceipts[message.id]) {
        if ((/* @__PURE__ */ new Date()).valueOf() - t0 > this.eventTimeout) throw new Error(`Timeout waiting for "${name}" event`);
        await new Promise((res) => setTimeout(() => res(true), 1));
      }
      const payload = this.eventReceipts[message.id];
      delete this.eventReceipts[message.id];
      return payload;
    }
    /**
    * Sets device change callback, remove if callback provided is `null`
    * @param {(Array<MediaDeviceInfo & {default: boolean}>): void|null} callback
    * @returns {true}
    */
    listenForDeviceChange(callback) {
      if (callback === null && this._deviceChangeCallback) {
        navigator.mediaDevices.removeEventListener("devicechange", this._deviceChangeCallback);
        this._deviceChangeCallback = null;
      } else if (callback !== null) {
        let lastId = 0;
        let lastDevices = [];
        const serializeDevices = (devices) => devices.map((d) => d.deviceId).sort().join(",");
        const cb = async () => {
          let id = ++lastId;
          const devices = await this.listDevices();
          if (id === lastId) {
            if (serializeDevices(lastDevices) !== serializeDevices(devices)) {
              lastDevices = devices;
              callback(devices.slice());
            }
          }
        };
        navigator.mediaDevices.addEventListener("devicechange", cb);
        cb();
        this._deviceChangeCallback = cb;
      }
      return true;
    }
    /**
    * Provide a callback for if/when device errors occur
    * @param {(({devices: Array<"cam" | "mic">, type: string, error?: Error}) => void) | null} callback
    * @returns {true}
    */
    listenForDeviceErrors(callback) {
      this._deviceErrorCallback = callback;
    }
    /**
    * Manually request permission to use the microphone
    * @returns {Promise<true>}
    */
    async requestPermission() {
      const permissionStatus = await navigator.permissions.query({
        name: "microphone"
      });
      if (permissionStatus.state === "denied") {
        if (this._deviceErrorCallback) this._deviceErrorCallback({
          devices: [
            "mic"
          ],
          type: "unknown",
          error: new Error("Microphone access denied")
        });
      } else if (permissionStatus.state === "prompt") try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: true
        });
        const tracks = stream.getTracks();
        tracks.forEach((track) => track.stop());
      } catch (e) {
        console.error("Error accessing microphone.");
        if (this._deviceErrorCallback) this._deviceErrorCallback({
          devices: [
            "mic"
          ],
          type: "unknown",
          error: e
        });
      }
      return true;
    }
    /**
    * List all eligible devices for recording, will request permission to use microphone
    * @returns {Promise<Array<MediaDeviceInfo & {default: boolean}>>}
    */
    async listDevices() {
      if (!navigator.mediaDevices || !("enumerateDevices" in navigator.mediaDevices)) throw new Error("Could not request user devices");
      await this.requestPermission();
      const devices = await navigator.mediaDevices.enumerateDevices();
      const audioDevices = devices.filter((device) => device.kind === "audioinput");
      return audioDevices;
    }
    /**
    * Begins a recording session and requests microphone permissions if not already granted
    * Microphone recording indicator will appear on browser tab but status will be "paused"
    * @param {string} [deviceId] if no device provided, default device will be used
    * @returns {Promise<true>}
    */
    async begin(deviceId) {
      if (this.processor) throw new Error(`Already connected: please call .end() to start a new session`);
      if (!navigator.mediaDevices || !("getUserMedia" in navigator.mediaDevices)) {
        if (this._deviceErrorCallback) this._deviceErrorCallback({
          devices: [
            "mic",
            "cam"
          ],
          type: "undefined-mediadevices"
        });
        throw new Error("Could not request user media");
      }
      deviceId = deviceId ?? this.deviceSelection?.deviceId;
      try {
        const config = {
          audio: true
        };
        if (deviceId) config.audio = {
          deviceId: {
            exact: deviceId
          }
        };
        this.stream = await navigator.mediaDevices.getUserMedia(config);
      } catch (err) {
        if (this._deviceErrorCallback) this._deviceErrorCallback({
          devices: [
            "mic"
          ],
          type: "unknown",
          error: err
        });
        throw new Error("Could not start media stream");
      }
      this.listDevices().then((devices) => {
        deviceId = this.stream.getAudioTracks()[0].getSettings().deviceId;
        console.log("find current device", devices, deviceId, this.stream.getAudioTracks()[0].getSettings());
        this.deviceSelection = devices.find((d) => d.deviceId === deviceId);
        console.log("current device", this.deviceSelection);
      });
      const context = new AudioContext({
        sampleRate: this.sampleRate
      });
      const source = context.createMediaStreamSource(this.stream);
      try {
        await context.audioWorklet.addModule(this.scriptSrc);
      } catch (e) {
        console.error(e);
        throw new Error(`Could not add audioWorklet module: ${this.scriptSrc}`);
      }
      const processor = new AudioWorkletNode(context, "audio_processor");
      processor.port.onmessage = (e) => {
        const { event, id, data } = e.data;
        if (event === "receipt") this.eventReceipts[id] = data;
        else if (event === "chunk") {
          if (this._chunkProcessorSize) {
            const buffer = this._chunkProcessorBuffer;
            this._chunkProcessorBuffer = {
              raw: $90e51b630ebb9a32$export$13afda237b1c9846.mergeBuffers(buffer.raw, data.raw),
              mono: $90e51b630ebb9a32$export$13afda237b1c9846.mergeBuffers(buffer.mono, data.mono)
            };
            if (this._chunkProcessorBuffer.mono.byteLength >= this._chunkProcessorSize) {
              this._chunkProcessor(this._chunkProcessorBuffer);
              this._chunkProcessorBuffer = {
                raw: new ArrayBuffer(0),
                mono: new ArrayBuffer(0)
              };
            }
          } else this._chunkProcessor(data);
        }
      };
      const node = source.connect(processor);
      const analyser = context.createAnalyser();
      analyser.fftSize = 8192;
      analyser.smoothingTimeConstant = 0.1;
      node.connect(analyser);
      if (this.outputToSpeakers) {
        console.warn("Warning: Output to speakers may affect sound quality,\nespecially due to system audio feedback preventative measures.\nuse only for debugging");
        analyser.connect(context.destination);
      }
      this.source = source;
      this.node = node;
      this.analyser = analyser;
      this.processor = processor;
      console.log("begin completed");
      return true;
    }
    /**
    * Gets the current frequency domain data from the recording track
    * @param {"frequency"|"music"|"voice"} [analysisType]
    * @param {number} [minDecibels] default -100
    * @param {number} [maxDecibels] default -30
    * @returns {import('./analysis/audio_analysis.js').AudioAnalysisOutputType}
    */
    getFrequencies(analysisType = "frequency", minDecibels = -100, maxDecibels = -30) {
      if (!this.processor) throw new Error("Session ended: please call .begin() first");
      return $4aa7d69f60688511$export$2c3136da0bf130f9.getFrequencies(this.analyser, this.sampleRate, null, analysisType, minDecibels, maxDecibels);
    }
    /**
    * Pauses the recording
    * Keeps microphone stream open but halts storage of audio
    * @returns {Promise<true>}
    */
    async pause() {
      if (!this.processor) throw new Error("Session ended: please call .begin() first");
      else if (!this.recording) throw new Error("Already paused: please call .record() first");
      if (this._chunkProcessorBuffer.raw.byteLength) this._chunkProcessor(this._chunkProcessorBuffer);
      this.log("Pausing ...");
      await this._event("stop");
      this.recording = false;
      return true;
    }
    /**
    * Start recording stream and storing to memory from the connected audio source
    * @param {(data: { mono: ArrayBuffer; raw: ArrayBuffer }) => any} [chunkProcessor]
    * @param {number} [chunkSize] chunkProcessor will not be triggered until this size threshold met in mono audio
    * @returns {Promise<true>}
    */
    async record(chunkProcessor = () => {
    }, chunkSize = 8192) {
      if (!this.processor) throw new Error("Session ended: please call .begin() first");
      else if (this.recording) throw new Error("Already recording: please call .pause() first");
      else if (typeof chunkProcessor !== "function") throw new Error(`chunkProcessor must be a function`);
      this._chunkProcessor = chunkProcessor;
      this._chunkProcessorSize = chunkSize;
      this._chunkProcessorBuffer = {
        raw: new ArrayBuffer(0),
        mono: new ArrayBuffer(0)
      };
      this.log("Recording ...");
      await this._event("start");
      this.recording = true;
      return true;
    }
    /**
    * Clears the audio buffer, empties stored recording
    * @returns {Promise<true>}
    */
    async clear() {
      if (!this.processor) throw new Error("Session ended: please call .begin() first");
      await this._event("clear");
      return true;
    }
    /**
    * Reads the current audio stream data
    * @returns {Promise<{meanValues: Float32Array, channels: Array<Float32Array>}>}
    */
    async read() {
      if (!this.processor) throw new Error("Session ended: please call .begin() first");
      this.log("Reading ...");
      const result = await this._event("read");
      return result;
    }
    /**
    * Saves the current audio stream to a file
    * @param {boolean} [force] Force saving while still recording
    * @returns {Promise<import('./wav_packer.js').WavPackerAudioType>}
    */
    async save(force = false) {
      if (!this.processor) throw new Error("Session ended: please call .begin() first");
      if (!force && this.recording) throw new Error("Currently recording: please call .pause() first, or call .save(true) to force");
      this.log("Exporting ...");
      const exportData = await this._event("export");
      const packer = new $90e51b630ebb9a32$export$13afda237b1c9846();
      const result = packer.pack(this.sampleRate, exportData.audio);
      return result;
    }
    /**
    * Ends the current recording session and saves the result
    * @returns {Promise<import('./wav_packer.js').WavPackerAudioType>}
    */
    async end() {
      if (!this.processor) throw new Error("Session ended: please call .begin() first");
      const _processor = this.processor;
      this.log("Stopping ...");
      await this._event("stop");
      this.recording = false;
      const tracks = this.stream.getTracks();
      tracks.forEach((track) => track.stop());
      this.log("Exporting ...");
      const exportData = await this._event("export", {}, _processor);
      this.processor.disconnect();
      this.source.disconnect();
      this.node.disconnect();
      this.analyser.disconnect();
      this.stream = null;
      this.processor = null;
      this.source = null;
      this.node = null;
      const packer = new $90e51b630ebb9a32$export$13afda237b1c9846();
      const result = packer.pack(this.sampleRate, exportData.audio);
      return result;
    }
    /**
    * Performs a full cleanup of WavRecorder instance
    * Stops actively listening via microphone and removes existing listeners
    * @returns {Promise<true>}
    */
    async quit() {
      this.listenForDeviceChange(null);
      this.deviceSelection = null;
      if (this.processor) await this.end();
      return true;
    }
  };
  globalThis.WavRecorder = $58a7d939ec2b36fc$export$439b217ca659a877;
  function $4223416b99b33991$var$resampleAudioBuffer(inputBuffer, inputSampleRate, outputSampleRate) {
    if (inputSampleRate === outputSampleRate) return inputBuffer;
    const inputView = new Int16Array(inputBuffer);
    const ratio = inputSampleRate / outputSampleRate;
    const outputLength = Math.round(inputView.length / ratio);
    const outputBuffer = new ArrayBuffer(outputLength * 2);
    const outputView = new Int16Array(outputBuffer);
    for (let i = 0; i < outputLength; i++) {
      const srcIndex = i * ratio;
      const srcIndexFloor = Math.floor(srcIndex);
      const srcIndexCeil = Math.min(srcIndexFloor + 1, inputView.length - 1);
      const t = srcIndex - srcIndexFloor;
      outputView[i] = Math.round(inputView[srcIndexFloor] * (1 - t) + inputView[srcIndexCeil] * t);
    }
    return outputBuffer;
  }
  var $4223416b99b33991$export$2934cf2d25c67a48 = class {
    /**
    * Create a new MediaStreamRecorder instance
    * @param {{sampleRate?: number, outputToSpeakers?: boolean, debug?: boolean}} [options]
    * @returns {MediaStreamRecorder}
    */
    constructor({ sampleRate = 44100, outputToSpeakers = false, debug = false } = {}) {
      this.scriptSrc = $a1f3ec78ca8ae68d$export$1f65f50a8cbff43c;
      this.sampleRate = sampleRate;
      this.outputToSpeakers = outputToSpeakers;
      this.debug = !!debug;
      this.stream = null;
      this.processor = null;
      this.source = null;
      this.node = null;
      this.recording = false;
      this._lastEventId = 0;
      this.eventReceipts = {};
      this.eventTimeout = 5e3;
      this._chunkProcessor = () => {
      };
      this._chunkProcessorSize = void 0;
      this._chunkProcessorBuffer = {
        raw: new ArrayBuffer(0),
        mono: new ArrayBuffer(0)
      };
    }
    /**
    * Logs data in debug mode
    * @param {...any} arguments
    * @returns {true}
    */
    log() {
      if (this.debug) this.log(...arguments);
      return true;
    }
    /**
    * Retrieves the current sampleRate for the recorder
    * @returns {number}
    */
    getSampleRate() {
      return this.sampleRate;
    }
    /**
    * Retrieves the current status of the recording
    * @returns {"ended"|"paused"|"recording"}
    */
    getStatus() {
      if (!this.processor) return "ended";
      else if (!this.recording) return "paused";
      else return "recording";
    }
    /**
    * Sends an event to the AudioWorklet
    * @private
    * @param {string} name
    * @param {{[key: string]: any}} data
    * @param {AudioWorkletNode} [_processor]
    * @returns {Promise<{[key: string]: any}>}
    */
    async _event(name, data = {}, _processor = null) {
      _processor = _processor || this.processor;
      if (!_processor) throw new Error("Can not send events without recording first");
      const message = {
        event: name,
        id: this._lastEventId++,
        data
      };
      _processor.port.postMessage(message);
      const t0 = (/* @__PURE__ */ new Date()).valueOf();
      while (!this.eventReceipts[message.id]) {
        if ((/* @__PURE__ */ new Date()).valueOf() - t0 > this.eventTimeout) throw new Error(`Timeout waiting for "${name}" event`);
        await new Promise((res) => setTimeout(() => res(true), 1));
      }
      const payload = this.eventReceipts[message.id];
      delete this.eventReceipts[message.id];
      return payload;
    }
    /**
    * Begins a recording session for the given audioTrack
    * Microphone recording indicator will appear on browser tab but status will be "paused"
    * @param {MediaStreamTrack} [audioTrack] if no device provided, default device will be used
    * @returns {Promise<true>}
    */
    async begin(audioTrack) {
      if (this.processor) throw new Error(`Already connected: please call .end() to start a new session`);
      if (!audioTrack || audioTrack.kind !== "audio") throw new Error("No audio track provided");
      this.stream = new MediaStream([
        audioTrack
      ]);
      const isFirefox = navigator.userAgent.toLowerCase().includes("firefox");
      let context;
      if (isFirefox)
        context = new AudioContext();
      else
        context = new AudioContext({
          sampleRate: this.sampleRate
        });
      const contextSampleRate = context.sampleRate;
      const source = context.createMediaStreamSource(this.stream);
      try {
        await context.audioWorklet.addModule(this.scriptSrc);
      } catch (e) {
        console.error(e);
        throw new Error(`Could not add audioWorklet module: ${this.scriptSrc}`);
      }
      const processor = new AudioWorkletNode(context, "audio_processor");
      processor.port.onmessage = (e) => {
        const { event, id, data } = e.data;
        if (event === "receipt") this.eventReceipts[id] = data;
        else if (event === "chunk") {
          const resampledData = {
            raw: $4223416b99b33991$var$resampleAudioBuffer(data.raw, contextSampleRate, this.sampleRate),
            mono: $4223416b99b33991$var$resampleAudioBuffer(data.mono, contextSampleRate, this.sampleRate)
          };
          if (this._chunkProcessorSize) {
            const buffer = this._chunkProcessorBuffer;
            this._chunkProcessorBuffer = {
              raw: $90e51b630ebb9a32$export$13afda237b1c9846.mergeBuffers(buffer.raw, resampledData.raw),
              mono: $90e51b630ebb9a32$export$13afda237b1c9846.mergeBuffers(buffer.mono, resampledData.mono)
            };
            if (this._chunkProcessorBuffer.mono.byteLength >= this._chunkProcessorSize) {
              this._chunkProcessor(this._chunkProcessorBuffer);
              this._chunkProcessorBuffer = {
                raw: new ArrayBuffer(0),
                mono: new ArrayBuffer(0)
              };
            }
          } else this._chunkProcessor(resampledData);
        }
      };
      const node = source.connect(processor);
      const analyser = context.createAnalyser();
      analyser.fftSize = 8192;
      analyser.smoothingTimeConstant = 0.1;
      node.connect(analyser);
      if (this.outputToSpeakers) {
        console.warn("Warning: Output to speakers may affect sound quality,\nespecially due to system audio feedback preventative measures.\nuse only for debugging");
        analyser.connect(context.destination);
      }
      this.source = source;
      this.node = node;
      this.analyser = analyser;
      this.processor = processor;
      return true;
    }
    /**
    * Gets the current frequency domain data from the recording track
    * @param {"frequency"|"music"|"voice"} [analysisType]
    * @param {number} [minDecibels] default -100
    * @param {number} [maxDecibels] default -30
    * @returns {import('./analysis/audio_analysis.js').AudioAnalysisOutputType}
    */
    getFrequencies(analysisType = "frequency", minDecibels = -100, maxDecibels = -30) {
      if (!this.processor) throw new Error("Session ended: please call .begin() first");
      return $4aa7d69f60688511$export$2c3136da0bf130f9.getFrequencies(this.analyser, this.sampleRate, null, analysisType, minDecibels, maxDecibels);
    }
    /**
    * Pauses the recording
    * Keeps microphone stream open but halts storage of audio
    * @returns {Promise<true>}
    */
    async pause() {
      if (!this.processor) throw new Error("Session ended: please call .begin() first");
      else if (!this.recording) throw new Error("Already paused: please call .record() first");
      if (this._chunkProcessorBuffer.raw.byteLength) this._chunkProcessor(this._chunkProcessorBuffer);
      this.log("Pausing ...");
      await this._event("stop");
      this.recording = false;
      return true;
    }
    /**
    * Start recording stream and storing to memory from the connected audio source
    * @param {(data: { mono: ArrayBuffer; raw: ArrayBuffer }) => any} [chunkProcessor]
    * @param {number} [chunkSize] chunkProcessor will not be triggered until this size threshold met in mono audio
    * @returns {Promise<true>}
    */
    async record(chunkProcessor = () => {
    }, chunkSize = 8192) {
      if (!this.processor) throw new Error("Session ended: please call .begin() first");
      else if (this.recording) throw new Error("Already recording: HELLO please call .pause() first");
      else if (typeof chunkProcessor !== "function") throw new Error(`chunkProcessor must be a function`);
      this._chunkProcessor = chunkProcessor;
      this._chunkProcessorSize = chunkSize;
      this._chunkProcessorBuffer = {
        raw: new ArrayBuffer(0),
        mono: new ArrayBuffer(0)
      };
      this.log("Recording ...");
      await this._event("start");
      this.recording = true;
      return true;
    }
    /**
    * Clears the audio buffer, empties stored recording
    * @returns {Promise<true>}
    */
    async clear() {
      if (!this.processor) throw new Error("Session ended: please call .begin() first");
      await this._event("clear");
      return true;
    }
    /**
    * Reads the current audio stream data
    * @returns {Promise<{meanValues: Float32Array, channels: Array<Float32Array>}>}
    */
    async read() {
      if (!this.processor) throw new Error("Session ended: please call .begin() first");
      this.log("Reading ...");
      const result = await this._event("read");
      return result;
    }
    /**
    * Saves the current audio stream to a file
    * @param {boolean} [force] Force saving while still recording
    * @returns {Promise<import('./wav_packer.js').WavPackerAudioType>}
    */
    async save(force = false) {
      if (!this.processor) throw new Error("Session ended: please call .begin() first");
      if (!force && this.recording) throw new Error("Currently recording: please call .pause() first, or call .save(true) to force");
      this.log("Exporting ...");
      const exportData = await this._event("export");
      const packer = new $90e51b630ebb9a32$export$13afda237b1c9846();
      const result = packer.pack(this.sampleRate, exportData.audio);
      return result;
    }
    /**
    * Ends the current recording session and saves the result
    * @returns {Promise<import('./wav_packer.js').WavPackerAudioType>}
    */
    async end() {
      if (!this.processor) throw new Error("Session ended: please call .begin() first");
      const _processor = this.processor;
      this.log("Stopping ...");
      await this._event("stop");
      this.recording = false;
      this.log("Exporting ...");
      const exportData = await this._event("export", {}, _processor);
      this.processor.disconnect();
      this.source.disconnect();
      this.node.disconnect();
      this.analyser.disconnect();
      this.stream = null;
      this.processor = null;
      this.source = null;
      this.node = null;
      const packer = new $90e51b630ebb9a32$export$13afda237b1c9846();
      const result = packer.pack(this.sampleRate, exportData.audio);
      return result;
    }
    /**
    * Performs a full cleanup of WavRecorder instance
    * Stops actively listening via microphone and removes existing listeners
    * @returns {Promise<true>}
    */
    async quit() {
      this.listenForDeviceChange(null);
      if (this.processor) await this.end();
      return true;
    }
  };
  globalThis.WavRecorder = WavRecorder;
  var $daa89bdc6099638f$export$4a0c46dbbe2ddb67 = class {
    constructor() {
      this._callbacks = {};
      this._micEnabled = true;
      this._camEnabled = false;
      this._supportsScreenShare = false;
    }
    setUserAudioCallback(userAudioCallback) {
      this._userAudioCallback = userAudioCallback;
    }
    setClientOptions(options, override = false) {
      if (this._options && !override) return;
      this._options = options;
      this._callbacks = options.callbacks ?? {};
      this._micEnabled = options.enableMic ?? true;
      this._camEnabled = options.enableCam ?? false;
    }
    get supportsScreenShare() {
      return this._supportsScreenShare;
    }
  };
  var $0817f76e57abfe7a$export$c95c65abc5f47125 = class extends $daa89bdc6099638f$export$4a0c46dbbe2ddb67 {
    constructor(enablePlayer = true, enableRecording = true, onTrackStartedCallback, onTrackStoppedCallback, recorderChunkSize, recorderSampleRate = 24e3, playerSampleRate = 24e3) {
      super();
      this._selectedCam = {};
      this._selectedMic = {};
      this._selectedSpeaker = {};
      this._remoteAudioLevelInterval = null;
      this._recorderChunkSize = void 0;
      this._initialized = false;
      this._connected = false;
      this._currentAudioTrack = null;
      this._connectResolve = null;
      this.onTrackStartedCallback = onTrackStartedCallback;
      this.onTrackStoppedCallback = onTrackStoppedCallback;
      this._recorderChunkSize = recorderChunkSize;
      this._supportsScreenShare = true;
      this._daily = noDaily_default.getCallInstance() ?? noDaily_default.createCallObject();
      if (enableRecording) this._mediaStreamRecorder = new $4223416b99b33991$export$2934cf2d25c67a48({
        sampleRate: recorderSampleRate
      });
      if (enablePlayer) this._wavStreamPlayer = new $17ba052b4c7c2439$export$9698d62c78b8f366({
        sampleRate: playerSampleRate
      });
      this._daily.on("track-started", this.handleTrackStarted.bind(this));
      this._daily.on("track-stopped", this.handleTrackStopped.bind(this));
      this._daily.on("available-devices-updated", this._handleAvailableDevicesUpdated.bind(this));
      this._daily.on("selected-devices-updated", this._handleSelectedDevicesUpdated.bind(this));
      this._daily.on("camera-error", this.handleDeviceError.bind(this));
      this._daily.on("local-audio-level", this._handleLocalAudioLevel.bind(this));
    }
    async initialize() {
      if (this._initialized) {
        console.warn("DailyMediaManager already initialized");
        return;
      }
      const infos = await this._daily.startCamera({
        startVideoOff: !this._camEnabled,
        startAudioOff: !this._micEnabled,
        dailyConfig: {
          useDevicePreferenceCookies: true
        }
      });
      const { devices } = await this._daily.enumerateDevices();
      const cams = devices.filter((d) => d.kind === "videoinput");
      const mics = devices.filter((d) => d.kind === "audioinput");
      const speakers = devices.filter((d) => d.kind === "audiooutput");
      this._callbacks.onAvailableCamsUpdated?.(cams);
      this._callbacks.onAvailableMicsUpdated?.(mics);
      this._callbacks.onAvailableSpeakersUpdated?.(speakers);
      this._selectedCam = infos.camera;
      this._callbacks.onCamUpdated?.(infos.camera);
      this._selectedMic = infos.mic;
      this._callbacks.onMicUpdated?.(infos.mic);
      this._selectedSpeaker = infos.speaker;
      this._callbacks.onSpeakerUpdated?.(infos.speaker);
      if (!this._daily.isLocalAudioLevelObserverRunning()) await this._daily.startLocalAudioLevelObserver(100);
      if (this._wavStreamPlayer) {
        await this._wavStreamPlayer.connect();
        if (!this._remoteAudioLevelInterval) this._remoteAudioLevelInterval = setInterval(() => {
          const frequencies = this._wavStreamPlayer.getFrequencies();
          let aveVal = 0;
          if (frequencies.values?.length) aveVal = frequencies.values.reduce((a, c) => a + c, 0) / frequencies.values.length;
          this._handleRemoteAudioLevel(aveVal);
        }, 100);
      }
      this._initialized = true;
    }
    async connect() {
      if (this._connected) {
        console.warn("DailyMediaManager already connected");
        return;
      }
      this._connected = true;
      if (!this._initialized) return new Promise((resolve) => {
        (async () => {
          this._connectResolve = resolve;
          await this.initialize();
          if (this._connectResolve && !this._mediaStreamRecorder) {
            this._connectResolve();
            this._connectResolve = null;
          }
        })();
      });
      if (this._micEnabled) this._startRecording();
    }
    async disconnect() {
      if (this._remoteAudioLevelInterval) clearInterval(this._remoteAudioLevelInterval);
      this._remoteAudioLevelInterval = null;
      this._daily.leave();
      this._currentAudioTrack = null;
      await this._mediaStreamRecorder?.end();
      this._wavStreamPlayer?.interrupt();
      this._initialized = false;
      this._connected = false;
    }
    async userStartedSpeaking() {
      return this._wavStreamPlayer?.interrupt();
    }
    bufferBotAudio(data, id) {
      return this._wavStreamPlayer?.add16BitPCM(data, id);
    }
    async getAllMics() {
      let devices = (await this._daily.enumerateDevices()).devices;
      return devices.filter((device) => device.kind === "audioinput");
    }
    async getAllCams() {
      let devices = (await this._daily.enumerateDevices()).devices;
      return devices.filter((device) => device.kind === "videoinput");
    }
    async getAllSpeakers() {
      let devices = (await this._daily.enumerateDevices()).devices;
      return devices.filter((device) => device.kind === "audiooutput");
    }
    updateMic(micId) {
      this._daily.setInputDevicesAsync({
        audioDeviceId: micId
      }).then((deviceInfo) => {
        this._selectedMic = deviceInfo.mic;
      });
    }
    updateCam(camId) {
      this._daily.setInputDevicesAsync({
        videoDeviceId: camId
      }).then((deviceInfo) => {
        this._selectedCam = deviceInfo.camera;
      });
    }
    async updateSpeaker(speakerId) {
      if (!this._wavStreamPlayer) {
        try {
          const dInfo = await this._daily.setOutputDeviceAsync({
            outputDeviceId: speakerId
          });
          this._selectedSpeaker = dInfo.speaker;
          this._callbacks.onSpeakerUpdated?.(this._selectedSpeaker);
        } catch (e) {
          console.error("Error setting output device", e);
        }
        return;
      }
      if (speakerId !== "default" && this._selectedSpeaker.deviceId === speakerId) return;
      let sID = speakerId;
      if (sID === "default") {
        const speakers = await this.getAllSpeakers();
        const defaultSpeaker = speakers.find((s) => s.deviceId === "default");
        if (!defaultSpeaker) {
          console.warn("No default speaker found");
          return;
        }
        speakers.splice(speakers.indexOf(defaultSpeaker), 1);
        const defaultSpeakerCp = speakers.find((s) => defaultSpeaker.label.includes(s.label));
        sID = defaultSpeakerCp?.deviceId ?? speakerId;
      }
      this._wavStreamPlayer?.updateSpeaker(sID).then(() => {
        this._selectedSpeaker = {
          deviceId: speakerId
        };
        this._callbacks.onSpeakerUpdated?.(this._selectedSpeaker);
      });
    }
    get selectedMic() {
      return this._selectedMic;
    }
    get selectedCam() {
      return this._selectedCam;
    }
    get selectedSpeaker() {
      return this._selectedSpeaker;
    }
    async enableMic(enable) {
      this._micEnabled = enable;
      if (!this._daily.participants()?.local) return;
      this._daily.setLocalAudio(enable);
      if (this._mediaStreamRecorder) {
        if (enable) {
          if (this._mediaStreamRecorder.getStatus() === "paused") this._startRecording();
        } else if (this._mediaStreamRecorder.getStatus() === "recording") this._mediaStreamRecorder.pause();
      }
    }
    enableCam(enable) {
      this._camEnabled = enable;
      this._daily.setLocalVideo(enable);
    }
    enableScreenShare(enable) {
      if (enable) this._daily.startScreenShare();
      else this._daily.stopScreenShare();
    }
    // NOTE: deliberately not `this._daily.localVideo()` / `localAudio()`. Daily
    // fires 'track-started'/'track-stopped' *before* it commits the new state
    // to the participant object those getters read from (see daily-js's
    // DAILY_EVENT_PARTICIPANT_UPDATED handling: maybeEventTrackStopped/Started
    // run, then `this._participants[id]` is reassigned). Callers that react to
    // TrackStarted/TrackStopped by reading isCamEnabled/isMicEnabled — e.g. to
    // resync UI state — would otherwise always observe the pre-toggle value.
    // _camEnabled/_micEnabled are updated synchronously in
    // handleTrackStarted/handleTrackStopped below, before those callbacks fire.
    get isCamEnabled() {
      return this._camEnabled;
    }
    get isMicEnabled() {
      return this._micEnabled;
    }
    get isSharingScreen() {
      return this._daily.localScreenAudio() || this._daily.localScreenVideo();
    }
    tracks() {
      const participants = this._daily.participants();
      return {
        local: {
          audio: participants?.local?.tracks?.audio?.persistentTrack,
          screenAudio: participants?.local?.tracks?.screenAudio?.persistentTrack,
          screenVideo: participants?.local?.tracks?.screenVideo?.persistentTrack,
          video: participants?.local?.tracks?.video?.persistentTrack
        }
      };
    }
    _startRecording() {
      if (!this._connected || !this._mediaStreamRecorder) return;
      try {
        this._mediaStreamRecorder.record((data) => {
          this._userAudioCallback(data.mono);
        }, this._recorderChunkSize);
      } catch (e) {
        const err = e;
        if (!err.message.includes("Already recording")) console.error("Error starting recording", e);
      }
    }
    _handleAvailableDevicesUpdated(event) {
      this._callbacks.onAvailableCamsUpdated?.(event.availableDevices.filter((d) => d.kind === "videoinput"));
      this._callbacks.onAvailableMicsUpdated?.(event.availableDevices.filter((d) => d.kind === "audioinput"));
      this._callbacks.onAvailableSpeakersUpdated?.(event.availableDevices.filter((d) => d.kind === "audiooutput"));
      if (this._selectedSpeaker.deviceId === "default") this.updateSpeaker("default");
    }
    _handleSelectedDevicesUpdated(event) {
      if (this._selectedCam?.deviceId !== event.devices.camera) {
        this._selectedCam = event.devices.camera;
        this._callbacks.onCamUpdated?.(event.devices.camera);
      }
      if (this._selectedMic?.deviceId !== event.devices.mic) {
        this._selectedMic = event.devices.mic;
        this._callbacks.onMicUpdated?.(event.devices.mic);
      }
    }
    handleDeviceError(ev) {
      const generateDeviceError = (error) => {
        const devices = [];
        switch (error.type) {
          case "permissions":
            error.blockedMedia.forEach((d) => {
              devices.push(d === "video" ? "cam" : "mic");
            });
            return new $db6391dc7d757577$export$64c9f614187c1e59(devices, error.type, error.msg, {
              blockedBy: error.blockedBy
            });
          case "not-found":
            error.missingMedia.forEach((d) => {
              devices.push(d === "video" ? "cam" : "mic");
            });
            return new $db6391dc7d757577$export$64c9f614187c1e59(devices, error.type, error.msg);
          case "constraints":
            error.failedMedia.forEach((d) => {
              devices.push(d === "video" ? "cam" : "mic");
            });
            return new $db6391dc7d757577$export$64c9f614187c1e59(devices, error.type, error.msg, {
              reason: error.reason
            });
          case "cam-in-use":
            devices.push("cam");
            return new $db6391dc7d757577$export$64c9f614187c1e59(devices, "in-use", error.msg);
          case "mic-in-use":
            devices.push("mic");
            return new $db6391dc7d757577$export$64c9f614187c1e59(devices, "in-use", error.msg);
          case "cam-mic-in-use":
            devices.push("cam");
            devices.push("mic");
            return new $db6391dc7d757577$export$64c9f614187c1e59(devices, "in-use", error.msg);
          case "undefined-mediadevices":
          case "unknown":
          default:
            devices.push("cam");
            devices.push("mic");
            return new $db6391dc7d757577$export$64c9f614187c1e59(devices, error.type, error.msg);
        }
      };
      const deviceError = generateDeviceError(ev.error);
      if (deviceError.devices.includes("mic")) this._micEnabled = this._daily.localAudio();
      if (deviceError.devices.includes("cam")) this._camEnabled = this._daily.localVideo();
      this._callbacks.onDeviceError?.(deviceError);
    }
    _handleLocalAudioLevel(ev) {
      this._callbacks.onLocalAudioLevel?.(ev.audioLevel);
    }
    _handleRemoteAudioLevel(audioLevel) {
      this._callbacks.onRemoteAudioLevel?.(audioLevel, $0817f76e57abfe7a$var$botParticipant());
    }
    async handleTrackStarted(event) {
      if (!event.participant?.local) return;
      if (event.track.kind === "audio") {
        this._micEnabled = true;
        if (this._mediaStreamRecorder) {
          const status = this._mediaStreamRecorder.getStatus();
          switch (status) {
            case "ended":
              try {
                await this._mediaStreamRecorder.begin(event.track);
                if (this._connected) {
                  this._startRecording();
                  if (this._connectResolve) {
                    this._connectResolve();
                    this._connectResolve = null;
                  }
                }
              } catch (e) {
              }
              break;
            case "paused":
              this._startRecording();
              break;
            case "recording":
            default:
              if (this._currentAudioTrack !== event.track) {
                await this._mediaStreamRecorder.end();
                try {
                  await this._mediaStreamRecorder.begin(event.track);
                  this._startRecording();
                } catch (e) {
                }
              } else console.warn("track-started event received for current track and already recording");
              break;
          }
        }
        this._currentAudioTrack = event.track;
      } else if (event.track.kind === "video") this._camEnabled = true;
      this._callbacks.onTrackStarted?.(event.track, event.participant ? $0817f76e57abfe7a$var$dailyParticipantToParticipant(event.participant) : void 0);
      this.onTrackStartedCallback?.(event);
    }
    handleTrackStopped(event) {
      if (!event.participant?.local) return;
      if (event.track.kind === "audio") {
        this._micEnabled = false;
        if (this._mediaStreamRecorder && this._mediaStreamRecorder.getStatus() === "recording") this._mediaStreamRecorder.pause();
      } else if (event.track.kind === "video") this._camEnabled = false;
      this._callbacks.onTrackStopped?.(event.track, event.participant ? $0817f76e57abfe7a$var$dailyParticipantToParticipant(event.participant) : void 0);
      this.onTrackStoppedCallback?.(event);
    }
  };
  var $0817f76e57abfe7a$var$dailyParticipantToParticipant = (p) => ({
    id: p.user_id,
    local: p.local,
    name: p.user_name
  });
  var $0817f76e57abfe7a$var$botParticipant = () => ({
    id: "bot",
    local: false,
    name: "Bot"
  });
  var $2f600f73c421a514$var$readyStates = [
    "CONNECTING",
    "OPEN",
    "CLOSING",
    "CLOSED"
  ];
  var $2f600f73c421a514$var$KEEP_ALIVE_INTERVAL = 5e3;
  var $2f600f73c421a514$var$KEEP_ALIVE_TIMEOUT = 15e3;
  var $2f600f73c421a514$var$WEBSOCKET_CONNECTION_TIMEOUT = 15e4;
  var $2f600f73c421a514$var$DEFAULT_RECONNECT_ATTEMPTS = 2;
  var $2f600f73c421a514$var$MAX_RECONNECT_ATTEMPTS = 10;
  var $2f600f73c421a514$var$DEFAULT_RECONNECT_INTERVAL = 1e3;
  var $2f600f73c421a514$var$MAX_RECONNECT_INTERVAL = 3e4;
  var $2f600f73c421a514$var$DEFAULT_RECONNECT_DECAY = 1.5;
  var $2f600f73c421a514$var$WEBSOCKET_TIMEOUT_CODE = 4100;
  var $2f600f73c421a514$var$SIG_CONNECTION_CANCELED = "SIG_CONNECTION_CANCELED";
  var $2f600f73c421a514$var$WEBSOCKET_ERROR = "WEBSOCKET_ERROR";
  var $2f600f73c421a514$var$LOG_LEVEL;
  (function(LOG_LEVEL) {
    LOG_LEVEL[LOG_LEVEL["DEBUG"] = 0] = "DEBUG";
    LOG_LEVEL[LOG_LEVEL["ERROR"] = 1] = "ERROR";
    LOG_LEVEL[LOG_LEVEL["INFO"] = 2] = "INFO";
    LOG_LEVEL[LOG_LEVEL["WARN"] = 3] = "WARN";
  })($2f600f73c421a514$var$LOG_LEVEL || ($2f600f73c421a514$var$LOG_LEVEL = {}));
  var $2f600f73c421a514$var$rWebSocket = class {
    constructor(url, protocols) {
      this._closedManually = false;
      this._errored = false;
      this._rejected = false;
      this._timed_out = false;
      this._initialConnectionOk = false;
      this._ws = new WebSocket(url, protocols);
    }
    addEventListener(type, listener) {
      this._ws.addEventListener(type, listener);
    }
    // Add other WebSocket methods as needed
    close(code, reason) {
      this._ws.close(code, reason);
    }
    send(data) {
      this._ws.send(data);
    }
    // Add getters for WebSocket properties
    get url() {
      return this._ws.url;
    }
    get readyState() {
      return this._ws.readyState;
    }
  };
  var $2f600f73c421a514$export$4f3d0ffd941ebefb = class extends import_events2.EventEmitter {
    constructor(address, protocols, options = {}) {
      super();
      if (!address) throw new Error("Need a valid WebSocket URL");
      this._ws = null;
      this._url = address;
      this._protocols = protocols;
      this._parseBlobToJson = options?.parseBlobToJson ?? true;
      this.init();
    }
    init() {
      this._keepAliveTimeout = $2f600f73c421a514$var$KEEP_ALIVE_TIMEOUT;
      this._keepAliveInterval = $2f600f73c421a514$var$KEEP_ALIVE_INTERVAL;
      this._disconnected = false;
      this._keepIntervalID = null;
      this._shouldRetryFn = null;
      this._connectionTimeout = $2f600f73c421a514$var$WEBSOCKET_CONNECTION_TIMEOUT;
      this._reconnectAttempts = 0;
      this._allowedReconnectAttempts = $2f600f73c421a514$var$DEFAULT_RECONNECT_ATTEMPTS;
      this._reconnectInterval = $2f600f73c421a514$var$DEFAULT_RECONNECT_INTERVAL;
      this._maxReconnectInterval = $2f600f73c421a514$var$MAX_RECONNECT_INTERVAL;
      this._reconnectDecay = $2f600f73c421a514$var$DEFAULT_RECONNECT_DECAY;
    }
    async connect() {
      return new Promise((resolve, reject) => {
        this._disconnected = false;
        this.clearReconnectTimeout();
        let ws = new $2f600f73c421a514$var$rWebSocket(this._url, this._protocols);
        this.setConnectionTimeout();
        ws.addEventListener("close", (evt) => {
          const closeEvent = evt;
          let code = ws._timed_out ? $2f600f73c421a514$var$WEBSOCKET_TIMEOUT_CODE : closeEvent.code;
          let reason = ws._timed_out ? "websocket connection timed out" : closeEvent.reason;
          ws._timed_out = false;
          if (!ws._closedManually && ws._initialConnectionOk) {
            console.warn(`signaling socket closed unexpectedly: ${code}${reason ? " " + reason : ""}`);
            this._closeSocket();
            this.emit("close", code, reason);
          } else this.log("signaling socket closed");
          if (!ws._closedManually && (ws._errored || ws._timed_out)) {
            console.warn(`signaling socket closed on error: ${code}${reason ? " " + reason : ""}`);
            if (!ws._rejected) {
              ws._rejected = true;
              const err = new Error(`WebSocket connection error (${code}): ${reason}`);
              err.name = $2f600f73c421a514$var$WEBSOCKET_ERROR;
              reject(err);
            }
          }
        });
        ws.addEventListener("open", (evt) => {
          this.log("wss connection opened to", $2f600f73c421a514$var$LOG_LEVEL.DEBUG, this._url);
          this.clearConnectionTimeout();
          if (ws._rejected || ws._timed_out) return;
          if (ws._closedManually || this._ws && this._ws !== ws) {
            ws._rejected = true;
            ws.close();
            let err = Error("wss connection interrupted by disconnect or newer connection");
            err.name = $2f600f73c421a514$var$SIG_CONNECTION_CANCELED;
            reject(err);
            return;
          }
          ws._initialConnectionOk = this._url;
          this._lastMsgRecvTime = Date.now();
          if (this._keepAliveInterval) this._keepIntervalID = setInterval(() => this.checkSocketHealthAndSendKeepAlive(), this._keepAliveInterval);
          this._ws = ws;
          this.emit("open");
          resolve(ws);
        });
        ws.addEventListener("error", (evt) => {
          if (!ws._closedManually) {
            const wsTarget = evt.currentTarget;
            this.log(`websocket error event: ${wsTarget?.url}`);
          }
          ws._errored = true;
        });
        ws.addEventListener("message", (msg) => {
          this._handleMessage(msg);
        });
      });
    }
    setConnectionTimeout() {
      this._connectionTimeoutID = setTimeout(async () => {
        this.log("Connection reconnect attempt timed out.");
        this.emit("connection-timeout");
        this.clearConnectionTimeout();
        await this._closeSocket();
      }, this._connectionTimeout);
    }
    clearConnectionTimeout() {
      clearTimeout(this._connectionTimeoutID);
      this._connectionTimeoutID = void 0;
    }
    clearReconnectTimeout() {
      clearTimeout(this._reconnectTimeoutID);
      this._reconnectTimeoutID = void 0;
    }
    clearKeepAliveInterval() {
      if (this._keepIntervalID) {
        clearInterval(this._keepIntervalID);
        this._keepIntervalID = null;
      }
    }
    async checkSocketHealthAndSendKeepAlive() {
      if (!(this._ws && this._ws.readyState === WebSocket.OPEN)) return;
      if (!this._keepAliveTimeout || !this._keepAliveInterval) return;
      if (Date.now() - this._lastMsgRecvTime > this._keepAliveTimeout) {
        this.log("Connection is stale, need to reconnect", $2f600f73c421a514$var$LOG_LEVEL.WARN);
        await this._closeSocket();
        return;
      }
      if (Date.now() - this._lastMsgSendTime < this._keepAliveInterval) return;
      this.log("Emitting keep-alive", $2f600f73c421a514$var$LOG_LEVEL.DEBUG);
      this.emit("keep-alive");
    }
    // We use the word manually here to imply the application using this code
    // or this code itself will decide to close the socket.
    async _closeSocket() {
      this.log("Closing");
      try {
        this.clearKeepAliveInterval();
        this._lastMsgRecvTime = 0;
        if (this._ws) {
          this._ws._closedManually = true;
          this._ws.close();
        }
        const shouldRetry = this._ws?._initialConnectionOk && this._shouldRetryFn && this._shouldRetryFn();
        this._ws = null;
        if (shouldRetry) {
          this.log("Emitting reconnect", $2f600f73c421a514$var$LOG_LEVEL.DEBUG);
          this.emit("reconnecting");
          await this.retryFailedConnection();
        }
      } catch (error) {
        this.log(`Error while closing and retrying: ${error}`, $2f600f73c421a514$var$LOG_LEVEL.ERROR);
      }
    }
    async retryFailedConnection() {
      if (this._reconnectAttempts < this._allowedReconnectAttempts) {
        if (this._reconnectTimeoutID) {
          this.log("Retry already scheduled");
          return;
        }
        this.log("Retrying failed connection");
        let timeout = (
          // The timeout logic is taken from
          // https://github.com/joewalnes/reconnecting-websocket
          this._reconnectInterval * Math.pow(this._reconnectDecay, this._reconnectAttempts)
        );
        timeout = timeout > this._maxReconnectInterval ? this._maxReconnectInterval : timeout;
        this.log(`Reconnecting in ${timeout / 1e3} seconds`);
        this._reconnectAttempts += 1;
        this._reconnectTimeoutID = setTimeout(() => this.connect(), timeout);
      } else {
        this.log("Maximum connection retry attempts exceeded", $2f600f73c421a514$var$LOG_LEVEL.ERROR);
        this.emit("reconnect-failed");
      }
    }
    log(msg, log_level = $2f600f73c421a514$var$LOG_LEVEL.DEBUG, ...args) {
      switch (log_level) {
        case $2f600f73c421a514$var$LOG_LEVEL.DEBUG:
          console.debug(`websocket: ${msg}`, ...args);
          break;
        case $2f600f73c421a514$var$LOG_LEVEL.ERROR:
          console.error(`websocket: ${msg}`, ...args);
          break;
        case $2f600f73c421a514$var$LOG_LEVEL.WARN:
          console.warn(`websocket: ${msg}`, ...args);
          break;
        case $2f600f73c421a514$var$LOG_LEVEL.INFO:
        default:
          console.log(`websocket: ${msg}`, ...args);
          break;
      }
    }
    async send(data) {
      try {
        if (this._ws && this._ws.readyState === WebSocket.OPEN) {
          this._lastMsgSendTime = Date.now();
          this._ws.send(data);
        } else this.log(`Failed to send data, web socket not open.`, $2f600f73c421a514$var$LOG_LEVEL.ERROR);
      } catch (error) {
        this.log(`Failed to send data. ${error}`, $2f600f73c421a514$var$LOG_LEVEL.ERROR);
      }
    }
    async close() {
      try {
        this.log("Closing websocket");
        this._disconnected = true;
        this.clearReconnectTimeout();
        this._closeSocket();
      } catch (error) {
        this.log(`Failed to close websocket. ${error}`);
      }
    }
    get readyState() {
      return this._ws?.readyState ?? WebSocket.CLOSED;
    }
    get url() {
      return this._url;
    }
    get keepAliveTimeout() {
      return this._keepAliveTimeout;
    }
    set keepAliveTimeout(keepAliveTimeout) {
      if (typeof keepAliveTimeout === "number") {
        this.log(`Setting ACK freshness timeout to ${keepAliveTimeout}`);
        this._keepAliveTimeout = keepAliveTimeout;
      }
    }
    get keepAliveInterval() {
      return this._keepAliveInterval;
    }
    set keepAliveInterval(keepAliveInterval) {
      if (typeof keepAliveInterval === "number") {
        this.log(`Setting keep-alive interval to ${keepAliveInterval}`);
        this._keepAliveInterval = keepAliveInterval;
      }
    }
    set shouldRetryFn(cb) {
      if (typeof cb === "function") this._shouldRetryFn = cb;
    }
    get connectionTimeout() {
      return this._connectionTimeout;
    }
    set connectionTimeout(timeout) {
      if (typeof timeout === "number") this._connectionTimeout = timeout;
    }
    get maxReconnectAttempts() {
      return this._allowedReconnectAttempts;
    }
    set maxReconnectAttempts(attempts) {
      if (attempts > 0 && attempts < $2f600f73c421a514$var$MAX_RECONNECT_ATTEMPTS) {
        this.log(`Setting maximum connection retry attempts to ${attempts}`);
        this._allowedReconnectAttempts = attempts;
      } else this._allowedReconnectAttempts = $2f600f73c421a514$var$DEFAULT_RECONNECT_ATTEMPTS;
    }
    get reconnectInterval() {
      return this._reconnectInterval;
    }
    set reconnectInterval(interval) {
      if (typeof interval === "number") this._reconnectInterval = interval < this._maxReconnectInterval ? interval : this._maxReconnectInterval;
    }
    async _handleMessage(event) {
      this._lastMsgRecvTime = Date.now();
      const data = event.data;
      const _parsePromise = new Promise((resolve, reject) => {
        if (typeof data === "string")
          resolve(data);
        else if (data instanceof ArrayBuffer) {
          const arrayBuffer = data;
          resolve(new Uint8Array(arrayBuffer));
        } else if (data instanceof Blob) {
          if (!this._parseBlobToJson) {
            resolve(data);
            return;
          }
          const blob = data;
          const reader = new FileReader();
          reader.onload = () => {
            const text = reader.result;
            try {
              const json = JSON.parse(text);
              resolve(json);
            } catch (e) {
              console.error("Failed to parse JSON from Blob:", e);
            }
          };
          reader.readAsText(blob);
        }
      });
      let msg = await _parsePromise;
      this.emit("message", msg);
    }
  };
  [
    "binaryType",
    "bufferedAmount",
    "extensions",
    "protocol",
    "readyState",
    "url",
    "keepAliveTimeout",
    "keepAliveInterval",
    "shouldRetryFn",
    "connectionTimeout",
    "maxReconnectAttempts",
    "reconnectInterval"
  ].forEach((property) => {
    Object.defineProperty($2f600f73c421a514$export$4f3d0ffd941ebefb.prototype, property, {
      enumerable: true
    });
  });
  [
    "CONNECTING",
    "OPEN",
    "CLOSING",
    "CLOSED"
  ].forEach((property) => {
    Object.defineProperty($2f600f73c421a514$export$4f3d0ffd941ebefb.prototype, property, {
      enumerable: true,
      value: $2f600f73c421a514$var$readyStates.indexOf(property)
    });
  });
  [
    "CONNECTING",
    "OPEN",
    "CLOSING",
    "CLOSED"
  ].forEach((property) => {
    Object.defineProperty($2f600f73c421a514$export$4f3d0ffd941ebefb, property, {
      enumerable: true,
      value: $2f600f73c421a514$var$readyStates.indexOf(property)
    });
  });
  var $f424abce94945317$exports = {};
  $parcel$export2($f424abce94945317$exports, "SmallWebRTCTransport", () => $f424abce94945317$export$62043589d053a879);
  var $f424abce94945317$var$TrackStatusMessage = class {
    constructor(receiver_index, enabled) {
      this.type = "trackStatus";
      this.receiver_index = receiver_index;
      this.enabled = enabled;
    }
  };
  var $f424abce94945317$var$WebRTCTrack = class {
    constructor(track) {
      this.track = track;
      this.status = "new";
    }
  };
  var $f424abce94945317$var$RENEGOTIATE_TYPE = "renegotiate";
  var $f424abce94945317$var$PEER_LEFT_TYPE = "peerLeft";
  var $f424abce94945317$var$SIGNALLING_TYPE = "signalling";
  var $f424abce94945317$var$SignallingMessageObject = class {
    constructor(message) {
      this.type = $f424abce94945317$var$SIGNALLING_TYPE;
      this.message = message;
    }
  };
  var $f424abce94945317$var$isOfferRefused = (e) => typeof Response !== "undefined" && e instanceof Response && e.status >= 400 && e.status < 500;
  var $f424abce94945317$var$AUDIO_TRANSCEIVER_INDEX = 0;
  var $f424abce94945317$var$VIDEO_TRANSCEIVER_INDEX = 1;
  var $f424abce94945317$var$SCREEN_VIDEO_TRANSCEIVER_INDEX = 2;
  var $f424abce94945317$export$62043589d053a879 = class extends $7ef5cee66c377f4d$export$86495b081fef8e52 {
    constructor(opts = {}) {
      super();
      this._webrtcRequest = null;
      this._connectResolved = null;
      this._connectFailed = null;
      this.pc = null;
      this.dc = null;
      this.audioCodec = null;
      this.videoCodec = null;
      this.pc_id = null;
      this.offerUrlTemplate = null;
      this.reconnectionAttempts = 0;
      this.maxReconnectionAttempts = 3;
      this.isReconnecting = false;
      this.keepAliveInterval = null;
      this._iceServers = [];
      this._incomingTracks = /* @__PURE__ */ new Map();
      this._canSendIceCandidates = false;
      this._candidateQueue = [];
      this.__flushTimeout = null;
      this._flushDelay = 200;
      this._lastNegotiationError = null;
      this._iceServers = opts.iceServers ?? [];
      this._waitForICEGathering = opts.waitForICEGathering ?? false;
      this.audioCodec = opts.audioCodec ?? null;
      this.videoCodec = opts.videoCodec ?? null;
      this.offerUrlTemplate = opts.offerUrlTemplate ?? null;
      this._webrtcRequest = this._resolveRequestInfo(opts);
      this.mediaManager = opts.mediaManager || new $0817f76e57abfe7a$export$c95c65abc5f47125(false, false, async (event) => {
        if (!this.pc) return;
        if (event.type == "audio") {
          $e0900798b6cc045b$export$af88d00dbe7f521.info("SmallWebRTCMediaManager replacing audio track");
          await this.getAudioTransceiver().sender.replaceTrack(event.track);
        } else if (event.type == "video") {
          $e0900798b6cc045b$export$af88d00dbe7f521.info("SmallWebRTCMediaManager replacing video track");
          await this.getVideoTransceiver().sender.replaceTrack(event.track);
        } else if (event.type == "screenVideo") {
          $e0900798b6cc045b$export$af88d00dbe7f521.info("SmallWebRTCMediaManager replacing screen video track");
          await this.getScreenVideoTransceiver().sender.replaceTrack(event.track);
        } else if (event.type == "screenAudio") $e0900798b6cc045b$export$af88d00dbe7f521.info("SmallWebRTCMediaManager does not yet support screen audio. Track is ignored.");
      }, (event) => $e0900798b6cc045b$export$af88d00dbe7f521.debug("SmallWebRTCMediaManager Track stopped:", event));
    }
    initialize(options, messageHandler) {
      this._options = options;
      this._callbacks = options.callbacks ?? {};
      this._onMessage = messageHandler;
      this.mediaManager.setClientOptions(options);
      this.state = "disconnected";
      $e0900798b6cc045b$export$af88d00dbe7f521.debug("[RTVI Transport] Initialized");
    }
    async initDevices() {
      this.state = "initializing";
      await this.mediaManager.initialize();
      this.state = "initialized";
    }
    setAudioCodec(audioCodec) {
      this.audioCodec = audioCodec;
    }
    setVideoCodec(videoCodec) {
      this.videoCodec = videoCodec;
    }
    _resolveRequestInfo(params) {
      let requestInfo = null;
      const _webrtcUrl = params.webrtcUrl ?? params.connectionUrl ?? null;
      if (_webrtcUrl) {
        const key = params.webrtcUrl ? "webrtcUrl" : "connectionUrl";
        $e0900798b6cc045b$export$af88d00dbe7f521.warn(`${key} is deprecated. Use webrtcRequestParams instead.`);
        if (params.webrtcRequestParams) $e0900798b6cc045b$export$af88d00dbe7f521.warn(`Both ${key} and webrtcRequestParams provided. Using webrtcRequestParams.`);
        else if (typeof _webrtcUrl === "string") requestInfo = {
          endpoint: _webrtcUrl
        };
        else $e0900798b6cc045b$export$af88d00dbe7f521.error(`Invalid ${key} provided in params. Ignoring.`);
      }
      if (params.webrtcRequestParams) {
        if ($d0e914667cc5346b$export$2dd7ca293b2783(params.webrtcRequestParams))
          requestInfo = params.webrtcRequestParams;
        else $e0900798b6cc045b$export$af88d00dbe7f521.error(`Invalid webrtcRequestParams provided in params. Ignoring.`);
      }
      return requestInfo ?? this._webrtcRequest;
    }
    _getStartEndpointAsString() {
      const startEndpoint = this.startBotParams?.endpoint;
      switch (typeof startEndpoint) {
        case "string":
          return startEndpoint;
        case "object":
          if (startEndpoint instanceof URL) return startEndpoint.toString();
          if (typeof Request !== "undefined" && startEndpoint instanceof Request) return startEndpoint.url;
      }
      return;
    }
    _isValidObject(value) {
      if (value === null || value === void 0) return false;
      if (typeof value !== "object") throw new $db6391dc7d757577$export$59b4786f333aac02("Invalid connection parameters");
      return true;
    }
    _fixConnectionOptionsParams(params, supportedKeys) {
      const snakeToCamel = (snakeCaseString) => {
        return snakeCaseString.replace(/_([a-z,A-Z])/g, (_, letter) => letter.toUpperCase());
      };
      let result = {};
      let sessionId;
      for (const [key, val] of Object.entries(params)) {
        const camelKey = snakeToCamel(key);
        if (camelKey === "sessionId") {
          sessionId = val;
          continue;
        }
        if (!supportedKeys.includes(camelKey)) {
          $e0900798b6cc045b$export$af88d00dbe7f521.warn(`Unrecognized connection parameter: ${key}. Ignored.`);
          continue;
        }
        result[camelKey] = val;
      }
      if (sessionId && this._shouldUseStartBotFallback(result)) result.webrtcRequestParams = this._buildRequestParamsBasedOnStartBotParams(sessionId);
      return result;
    }
    _shouldUseStartBotFallback(options) {
      const hasStartEndpoint = !!this._getStartEndpointAsString();
      const hasNoConnectionParams = !options.webrtcUrl && !options.connectionUrl && !options.webrtcRequestParams;
      return hasStartEndpoint && hasNoConnectionParams;
    }
    _buildRequestParamsBasedOnStartBotParams(sessionId) {
      const startEndpoint = this._getStartEndpointAsString();
      const offerUrl = this.offerUrlTemplate ? this.offerUrlTemplate.replace(":sessionId", sessionId) : startEndpoint.replace("/start", `/sessions/${sessionId}/api/offer`);
      if (typeof Request !== "undefined" && this.startBotParams.endpoint instanceof Request) return {
        endpoint: new Request(offerUrl, this.startBotParams?.endpoint)
      };
      return {
        endpoint: offerUrl,
        headers: this.startBotParams.headers
      };
    }
    _validateConnectionParams(connectParams) {
      if (!this._isValidObject(connectParams)) return void 0;
      const params = connectParams;
      const supportedKeys = [
        "webrtcUrl",
        "connectionUrl",
        "webrtcRequestParams",
        "iceConfig"
      ];
      const fixedParams = this._fixConnectionOptionsParams(params, supportedKeys);
      const webrtcRequestParams = this._resolveRequestInfo(fixedParams);
      if (webrtcRequestParams) fixedParams.webrtcRequestParams = webrtcRequestParams;
      delete fixedParams.connectionUrl;
      delete fixedParams.webrtcUrl;
      if (Object.keys(fixedParams).length === 0) return void 0;
      return fixedParams;
    }
    async _connect(connectParams) {
      if (this._abortController?.signal.aborted) return;
      this.state = "connecting";
      if (connectParams?.iceConfig?.iceServers) this._iceServers = connectParams?.iceConfig?.iceServers;
      this._webrtcRequest = connectParams?.webrtcRequestParams ?? this._webrtcRequest;
      if (!this._webrtcRequest) {
        $e0900798b6cc045b$export$af88d00dbe7f521.error("No request details provided for WebRTC connection");
        this.state = "error";
        throw new $db6391dc7d757577$export$e0624a511a2c4e9();
      }
      await this.mediaManager.connect();
      const connected = new Promise((resolve, reject) => {
        this._connectResolved = resolve;
        this._connectFailed = reject;
      });
      await this.startNewPeerConnection();
      if (this._abortController?.signal.aborted) return;
      if (this.dc?.readyState !== "open")
        await connected;
      this.state = "connected";
      this._callbacks.onConnected?.();
      this._callbacks.onBotConnected?.($f424abce94945317$var$botParticipant(this.pc_id));
    }
    syncTrackStatus() {
      this.sendSignallingMessage(new $f424abce94945317$var$TrackStatusMessage($f424abce94945317$var$AUDIO_TRANSCEIVER_INDEX, this.mediaManager.isMicEnabled));
      this.sendSignallingMessage(new $f424abce94945317$var$TrackStatusMessage($f424abce94945317$var$VIDEO_TRANSCEIVER_INDEX, this.mediaManager.isCamEnabled));
      if (this.mediaManager.supportsScreenShare) this.sendSignallingMessage(new $f424abce94945317$var$TrackStatusMessage($f424abce94945317$var$SCREEN_VIDEO_TRANSCEIVER_INDEX, this.mediaManager.isSharingScreen && !!this.mediaManager.tracks().local.screenVideo));
    }
    sendReadyMessage() {
      this.state = "ready";
      this.sendMessage($c0d10c4690969999$export$69aa9ab0334b212.clientReady());
    }
    sendMessage(message) {
      if (!this.dc || this.dc.readyState !== "open") {
        $e0900798b6cc045b$export$af88d00dbe7f521.warn(`Datachannel is not ready. Message not sent: ${message}`);
        return;
      }
      if (!$dfd757760e36925b$export$48f8227f1e7323f5(message, this._maxMessageSize)) throw new $db6391dc7d757577$export$78e1011ee1942cf6("Message data too large. Max size is " + this._maxMessageSize);
      this.dc?.send(JSON.stringify(message));
    }
    sendSignallingMessage(message) {
      if (!this.dc || this.dc.readyState !== "open") {
        $e0900798b6cc045b$export$af88d00dbe7f521.warn(`Datachannel is not ready. Message not sent: ${message}`);
        return;
      }
      const signallingMessage = new $f424abce94945317$var$SignallingMessageObject(message);
      this.dc?.send(JSON.stringify(signallingMessage));
    }
    async _disconnect() {
      this.state = "disconnecting";
      await this.stop();
      this.state = "disconnected";
    }
    createPeerConnection() {
      const config = {
        iceServers: this._iceServers
      };
      let pc = new RTCPeerConnection(config);
      pc.onicecandidate = async (event) => {
        if (event.candidate) {
          $e0900798b6cc045b$export$af88d00dbe7f521.debug("New ICE candidate:", event.candidate);
          await this.sendIceCandidate(event.candidate);
        } else $e0900798b6cc045b$export$af88d00dbe7f521.info("All ICE candidates have been sent.");
      };
      pc.addEventListener("icegatheringstatechange", () => {
        if (pc.iceGatheringState === "complete" && pc.iceConnectionState === "checking" && this._waitForICEGathering) {
          $e0900798b6cc045b$export$af88d00dbe7f521.info("Ice gathering completed and connection is still checking. Trying to reconnect.");
          this.attemptReconnection(false);
        }
      });
      pc.addEventListener("iceconnectionstatechange", () => this.handleICEConnectionStateChange());
      $e0900798b6cc045b$export$af88d00dbe7f521.debug(`iceConnectionState: ${pc.iceConnectionState}`);
      pc.addEventListener("signalingstatechange", () => {
        if (pc !== this.pc) return;
        $e0900798b6cc045b$export$af88d00dbe7f521.debug(`signalingState: ${pc.signalingState}`);
        if (pc.signalingState == "stable") this.handleReconnectionCompleted();
      });
      $e0900798b6cc045b$export$af88d00dbe7f521.debug(`signalingState: ${pc.signalingState}`);
      pc.addEventListener("track", (evt) => {
        const streamType = evt.transceiver ? evt.transceiver.mid === "0" ? "microphone" : evt.transceiver.mid === "1" ? "camera" : "screenVideo" : null;
        if (!streamType) {
          $e0900798b6cc045b$export$af88d00dbe7f521.warn("Received track without transceiver mid", evt);
          return;
        }
        $e0900798b6cc045b$export$af88d00dbe7f521.debug(`Received new remote track for ${streamType}`);
        this._incomingTracks.set(streamType, new $f424abce94945317$var$WebRTCTrack(evt.track));
        evt.track.addEventListener("unmute", () => {
          const t = this._incomingTracks.get(streamType);
          if (!t) return;
          $e0900798b6cc045b$export$af88d00dbe7f521.debug(`Remote track unmuted: ${streamType}`);
          t.status = "unmuted";
          this._callbacks.onTrackStarted?.(evt.track);
        });
        evt.track.addEventListener("mute", () => {
          const t = this._incomingTracks.get(streamType);
          if (!t || t.status !== "unmuted") return;
          $e0900798b6cc045b$export$af88d00dbe7f521.debug(`Remote track muted: ${streamType}`);
          t.status = "muted";
          this._callbacks.onTrackStopped?.(evt.track);
        });
        evt.track.addEventListener("ended", () => {
          $e0900798b6cc045b$export$af88d00dbe7f521.debug(`Remote track ended: ${streamType}`);
          this._callbacks.onTrackStopped?.(evt.track);
          this._incomingTracks.delete(streamType);
        });
      });
      return pc;
    }
    handleICEConnectionStateChange() {
      if (!this.pc) return;
      $e0900798b6cc045b$export$af88d00dbe7f521.debug(`ICE Connection State: ${this.pc.iceConnectionState}`);
      if (this.pc.iceConnectionState === "failed") {
        $e0900798b6cc045b$export$af88d00dbe7f521.debug("ICE connection failed, attempting restart.");
        this.attemptReconnection(true);
      } else if (this.pc.iceConnectionState === "disconnected")
        setTimeout(() => {
          if (this.pc?.iceConnectionState === "disconnected") {
            $e0900798b6cc045b$export$af88d00dbe7f521.debug("Still disconnected, attempting reconnection.");
            this.attemptReconnection(true);
          }
        }, 5e3);
    }
    handleReconnectionCompleted() {
      this.reconnectionAttempts = 0;
      this.isReconnecting = false;
    }
    async attemptReconnection(recreatePeerConnection = false) {
      if (this._abortController?.signal.aborted) {
        $e0900798b6cc045b$export$af88d00dbe7f521.debug("Transport disconnected, skipping reconnection.");
        return;
      }
      if (this.isReconnecting) {
        $e0900798b6cc045b$export$af88d00dbe7f521.debug("Reconnection already in progress, skipping.");
        return;
      }
      if (this.reconnectionAttempts >= this.maxReconnectionAttempts) {
        $e0900798b6cc045b$export$af88d00dbe7f521.debug("Max reconnection attempts reached. Stopping transport.");
        await this.stop(this.buildTransportStartError());
        return;
      }
      this.isReconnecting = true;
      this.reconnectionAttempts++;
      $e0900798b6cc045b$export$af88d00dbe7f521.debug(`Reconnection attempt ${this.reconnectionAttempts}...`);
      try {
        if (recreatePeerConnection) {
          const oldPC = this.pc;
          await this.startNewPeerConnection(recreatePeerConnection);
          if (oldPC) {
            (0, $e0900798b6cc045b$export$af88d00dbe7f521).debug("closing old peer connection");
            this.closePeerConnection(oldPC);
          }
        } else await this.negotiate();
      } catch (e) {
        $e0900798b6cc045b$export$af88d00dbe7f521.error(`Reconnection stopped: ${e}`);
      }
    }
    async waitForIceGatheringComplete(timeoutMs = 2e3) {
      const pc = this.pc;
      if (pc.iceGatheringState === "complete") return;
      $e0900798b6cc045b$export$af88d00dbe7f521.info("Waiting for ICE gathering to complete. Current state:", pc.iceGatheringState);
      return new Promise((resolve) => {
        let timeoutId;
        const cleanup = () => {
          pc.removeEventListener("icegatheringstatechange", checkState);
          clearTimeout(timeoutId);
        };
        const checkState = () => {
          $e0900798b6cc045b$export$af88d00dbe7f521.debug("icegatheringstatechange:", pc.iceGatheringState);
          if (pc.iceGatheringState === "complete") {
            cleanup();
            resolve();
          }
        };
        const onTimeout = () => {
          $e0900798b6cc045b$export$af88d00dbe7f521.debug(`ICE gathering timed out after ${timeoutMs} ms.`);
          cleanup();
          resolve();
        };
        pc.addEventListener("icegatheringstatechange", checkState);
        timeoutId = setTimeout(onTimeout, timeoutMs);
        checkState();
      });
    }
    async sendIceCandidate(candidate) {
      if (!this._webrtcRequest) {
        $e0900798b6cc045b$export$af88d00dbe7f521.error("No request details provided for WebRTC connection");
        return;
      }
      this._candidateQueue.push(candidate);
      if (!this.__flushTimeout) this.__flushTimeout = setTimeout(() => this.flushIceCandidates(), this._flushDelay);
    }
    async flushIceCandidates() {
      this.__flushTimeout = null;
      if (!this._webrtcRequest || this._candidateQueue.length === 0 || !this._canSendIceCandidates) return;
      const candidates = this._candidateQueue.splice(0, this._candidateQueue.length);
      let headers;
      try {
        if (typeof Request !== "undefined" && this._webrtcRequest.endpoint instanceof Request) {
          console.log("Using Request object headers");
          headers = this._webrtcRequest.endpoint.headers;
        } else headers = new Headers({
          "Content-Type": "application/json",
          ...Object.fromEntries((this._webrtcRequest.headers ?? new Headers()).entries())
        });
        const payload = {
          pc_id: this.pc_id,
          candidates: candidates.map((c) => ({
            candidate: c.candidate,
            sdp_mid: c.sdpMid,
            sdp_mline_index: c.sdpMLineIndex
          }))
        };
        await fetch(this._webrtcRequest.endpoint, {
          method: "PATCH",
          headers,
          body: JSON.stringify(payload)
        });
      } catch (e) {
        $e0900798b6cc045b$export$af88d00dbe7f521.error(`Failed to send ICE candidate: ${e}`);
      }
    }
    async negotiate(recreatePeerConnection = false) {
      if (!this.pc) return Promise.reject("Peer connection is not initialized");
      if (!this._webrtcRequest) {
        $e0900798b6cc045b$export$af88d00dbe7f521.error("No request details provided for WebRTC connection");
        this.state = "error";
        throw new $db6391dc7d757577$export$e0624a511a2c4e9();
      }
      try {
        const offer = await this.pc.createOffer();
        await this.pc.setLocalDescription(offer);
        if (this._waitForICEGathering) await this.waitForIceGatheringComplete();
        let offerSdp = this.pc.localDescription;
        if (this.audioCodec && this.audioCodec !== "default")
          offerSdp.sdp = this.sdpFilterCodec("audio", this.audioCodec, offerSdp.sdp);
        if (this.videoCodec && this.videoCodec !== "default")
          offerSdp.sdp = this.sdpFilterCodec("video", this.videoCodec, offerSdp.sdp);
        (0, $e0900798b6cc045b$export$af88d00dbe7f521).debug(`Will create offer for peerId: ${this.pc_id}`);
        const requestData = {
          sdp: offerSdp.sdp,
          type: offerSdp.type,
          pc_id: this.pc_id,
          restart_pc: recreatePeerConnection
        };
        let request;
        if (typeof Request !== "undefined" && this._webrtcRequest.endpoint instanceof Request) request = {
          endpoint: new Request(this._webrtcRequest.endpoint, {
            body: JSON.stringify(requestData)
          })
        };
        else {
          request = (0, import_cloneDeep.default)(this._webrtcRequest);
          if (this._webrtcRequest.requestData) requestData.requestData = this._webrtcRequest.requestData;
          request.requestData = requestData;
        }
        const answer = await (0, $d0e914667cc5346b$export$699251e5611cc6db)(request);
        this.pc_id = answer.pc_id;
        (0, $e0900798b6cc045b$export$af88d00dbe7f521).debug(`Received answer for peer connection id ${answer.pc_id}`);
        await this.pc.setRemoteDescription(answer);
        this._canSendIceCandidates = true;
        await this.flushIceCandidates();
      } catch (e) {
        this._lastNegotiationError = e;
        if ($f424abce94945317$var$isOfferRefused(e)) {
          $e0900798b6cc045b$export$af88d00dbe7f521.error(`WebRTC offer rejected with status ${e.status}`);
          this.isReconnecting = false;
          await this.stop(this.buildTransportStartError());
          return;
        }
        $e0900798b6cc045b$export$af88d00dbe7f521.debug(`Reconnection attempt ${this.reconnectionAttempts} failed: ${e}`);
        this.isReconnecting = false;
        setTimeout(() => this.attemptReconnection(true), 2e3);
      }
    }
    buildTransportStartError() {
      const e = this._lastNegotiationError;
      const error = new $db6391dc7d757577$export$e0624a511a2c4e9($f424abce94945317$var$isOfferRefused(e) ? `WebRTC offer rejected with status ${e.status}` : `Offer request failed${e ? `: ${String(e)}` : "."}`);
      error.cause = e;
      error.status = e?.status;
      return error;
    }
    addInitialTransceivers() {
      this.pc.addTransceiver("audio", {
        direction: "sendrecv"
      });
      this.pc.addTransceiver("video", {
        direction: "sendrecv"
      });
      if (this.mediaManager.supportsScreenShare)
        this.pc.addTransceiver("video", {
          direction: "sendonly"
        });
    }
    getAudioTransceiver() {
      return this.pc.getTransceivers()[$f424abce94945317$var$AUDIO_TRANSCEIVER_INDEX];
    }
    getVideoTransceiver() {
      return this.pc.getTransceivers()[$f424abce94945317$var$VIDEO_TRANSCEIVER_INDEX];
    }
    getScreenVideoTransceiver() {
      return this.pc.getTransceivers()[$f424abce94945317$var$SCREEN_VIDEO_TRANSCEIVER_INDEX];
    }
    async startNewPeerConnection(recreatePeerConnection = false) {
      this.pc = this.createPeerConnection();
      this.addInitialTransceivers();
      this.dc = this.createDataChannel("chat", {
        ordered: true
      });
      await this.addUserMedia();
      await this.negotiate(recreatePeerConnection);
    }
    async addUserMedia() {
      $e0900798b6cc045b$export$af88d00dbe7f521.debug(`addUserMedia this.tracks(): ${this.tracks()}`);
      let audioTrack = this.tracks().local.audio;
      $e0900798b6cc045b$export$af88d00dbe7f521.debug(`addUserMedia audioTrack: ${audioTrack}`);
      if (audioTrack) await this.getAudioTransceiver().sender.replaceTrack(audioTrack);
      let videoTrack = this.tracks().local.video;
      $e0900798b6cc045b$export$af88d00dbe7f521.debug(`addUserMedia videoTrack: ${videoTrack}`);
      if (videoTrack) await this.getVideoTransceiver().sender.replaceTrack(videoTrack);
      if (this.mediaManager.supportsScreenShare) {
        videoTrack = this.tracks().local.screenVideo;
        $e0900798b6cc045b$export$af88d00dbe7f521.debug(`addUserMedia screenVideoTrack: ${videoTrack}`);
        if (videoTrack) await this.getScreenVideoTransceiver().sender.replaceTrack(videoTrack);
      }
    }
    // Method to handle a general message (this can be expanded for other types of messages)
    handleMessage(message) {
      try {
        const messageObj = JSON.parse(message);
        (0, $e0900798b6cc045b$export$af88d00dbe7f521).debug("received message:", messageObj);
        if (messageObj.type === $f424abce94945317$var$SIGNALLING_TYPE) this.handleSignallingMessage(messageObj);
        else if (messageObj.label === "rtvi-ai") this._onMessage({
          id: messageObj.id,
          type: messageObj.type,
          data: messageObj.data
        });
      } catch (error) {
        $e0900798b6cc045b$export$af88d00dbe7f521.error("Failed to parse JSON message:", error);
      }
    }
    // Method to handle signalling messages specifically
    async handleSignallingMessage(messageObj) {
      const signallingMessage = messageObj;
      switch (signallingMessage.message.type) {
        case $f424abce94945317$var$RENEGOTIATE_TYPE:
          this.attemptReconnection(false);
          break;
        case $f424abce94945317$var$PEER_LEFT_TYPE:
          this._callbacks.onBotDisconnected?.($f424abce94945317$var$botParticipant(this.pc_id));
          break;
        default:
          $e0900798b6cc045b$export$af88d00dbe7f521.warn("Unknown signalling message:", signallingMessage.message);
      }
    }
    createDataChannel(label, options) {
      const dc = this.pc.createDataChannel(label, options);
      dc.addEventListener("close", () => {
        $e0900798b6cc045b$export$af88d00dbe7f521.debug("datachannel closed");
        if (this.keepAliveInterval) {
          clearInterval(this.keepAliveInterval);
          this.keepAliveInterval = null;
        }
      });
      dc.addEventListener("open", () => {
        $e0900798b6cc045b$export$af88d00dbe7f521.debug("datachannel opened");
        this._maxMessageSize = this.pc?.sctp?.maxMessageSize ?? 65536;
        if (this._connectResolved) {
          this.syncTrackStatus();
          this._connectResolved();
          this._connectResolved = null;
          this._connectFailed = null;
        }
        this.keepAliveInterval = setInterval(() => {
          if (dc.readyState !== "open") return;
          const message = "ping: " + (/* @__PURE__ */ new Date()).getTime();
          dc.send(message);
        }, 1e3);
      });
      dc.addEventListener("message", (evt) => {
        let message = evt.data;
        this.handleMessage(message);
      });
      return dc;
    }
    closePeerConnection(pc) {
      pc.getTransceivers().forEach((transceiver) => {
        if (transceiver.stop) transceiver.stop();
      });
      pc.getSenders().forEach((sender) => {
        sender.track?.stop();
      });
      pc.close();
    }
    async stop(error) {
      if (!this.pc) {
        $e0900798b6cc045b$export$af88d00dbe7f521.debug("Peer connection is already closed or null.");
        return;
      }
      if (error) this.state = "error";
      if (this.dc) this.dc.close();
      this.closePeerConnection(this.pc);
      this.pc = null;
      await this.mediaManager.disconnect();
      this.pc_id = null;
      this.reconnectionAttempts = 0;
      this.isReconnecting = false;
      this._lastNegotiationError = null;
      this._callbacks.onDisconnected?.();
      this._candidateQueue = [];
      this._canSendIceCandidates = false;
      if (this._connectFailed) this._connectFailed(error ?? new $db6391dc7d757577$export$e0624a511a2c4e9());
      this._connectFailed = null;
      this._connectResolved = null;
    }
    getAllMics() {
      return this.mediaManager.getAllMics();
    }
    getAllCams() {
      return this.mediaManager.getAllCams();
    }
    getAllSpeakers() {
      return this.mediaManager.getAllSpeakers();
    }
    async updateMic(micId) {
      return this.mediaManager.updateMic(micId);
    }
    updateCam(camId) {
      return this.mediaManager.updateCam(camId);
    }
    updateSpeaker(speakerId) {
      return this.mediaManager.updateSpeaker(speakerId);
    }
    get selectedMic() {
      return this.mediaManager.selectedMic;
    }
    get selectedCam() {
      return this.mediaManager.selectedCam;
    }
    get selectedSpeaker() {
      return this.mediaManager.selectedSpeaker;
    }
    set iceServers(iceServers) {
      this._iceServers = iceServers;
    }
    get iceServers() {
      return this._iceServers;
    }
    enableMic(enable) {
      this.mediaManager.enableMic(enable);
      this.sendSignallingMessage(new $f424abce94945317$var$TrackStatusMessage($f424abce94945317$var$AUDIO_TRANSCEIVER_INDEX, enable));
    }
    enableCam(enable) {
      this.mediaManager.enableCam(enable);
      this.sendSignallingMessage(new $f424abce94945317$var$TrackStatusMessage($f424abce94945317$var$VIDEO_TRANSCEIVER_INDEX, enable));
    }
    async enableScreenShare(enable) {
      if (!this.mediaManager.supportsScreenShare) throw new $db6391dc7d757577$export$bd0820eb8444fcd9("enableScreenShare", "mediaManager", "Screen sharing is not supported by the current media manager");
      this.mediaManager.enableScreenShare(enable);
      this.sendSignallingMessage(new $f424abce94945317$var$TrackStatusMessage($f424abce94945317$var$SCREEN_VIDEO_TRANSCEIVER_INDEX, enable));
    }
    get isCamEnabled() {
      return this.mediaManager.isCamEnabled;
    }
    get isMicEnabled() {
      return this.mediaManager.isMicEnabled;
    }
    get isSharingScreen() {
      return this.mediaManager.isSharingScreen;
    }
    get state() {
      return this._state;
    }
    set state(state) {
      if (this._state === state) return;
      this._state = state;
      this._callbacks.onTransportStateChanged?.(state);
    }
    tracks() {
      return this.mediaManager.tracks();
    }
    sdpFilterCodec(kind, codec, realSdp) {
      const allowed = [];
      const rtxRegex = new RegExp("a=fmtp:(\\d+) apt=(\\d+)\\r$");
      const codecRegex = new RegExp("a=rtpmap:([0-9]+) " + this.escapeRegExp(codec));
      const videoRegex = new RegExp("(m=" + kind + " .*?)( ([0-9]+))*\\s*$");
      const lines = realSdp.split("\n");
      let isKind = false;
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].startsWith("m=" + kind + " ")) isKind = true;
        else if (lines[i].startsWith("m=")) isKind = false;
        if (isKind) {
          const match = lines[i].match(codecRegex);
          if (match) allowed.push(parseInt(match[1]));
          const matchRtx = lines[i].match(rtxRegex);
          if (matchRtx && allowed.includes(parseInt(matchRtx[2]))) allowed.push(parseInt(matchRtx[1]));
        }
      }
      const skipRegex = "a=(fmtp|rtcp-fb|rtpmap):([0-9]+)";
      let sdp = "";
      isKind = false;
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].startsWith("m=" + kind + " ")) isKind = true;
        else if (lines[i].startsWith("m=")) isKind = false;
        if (isKind) {
          const skipMatch = lines[i].match(skipRegex);
          if (skipMatch && !allowed.includes(parseInt(skipMatch[2]))) continue;
          else if (lines[i].match(videoRegex)) sdp += lines[i].replace(videoRegex, "$1 " + allowed.join(" ")) + "\n";
          else sdp += lines[i] + "\n";
        } else sdp += lines[i] + "\n";
      }
      return sdp;
    }
    escapeRegExp(string) {
      return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }
  };
  $f424abce94945317$export$62043589d053a879.SERVICE_NAME = "small-webrtc-transport";
  var $f424abce94945317$var$botParticipant = (pc_id) => ({
    id: pc_id || "bot",
    local: false,
    name: "bot"
  });
  var STORAGE_KEY = "voqalize-client-transport:call";
  var DISCONNECT_BOT = "disconnect-bot";
  function sessionCallStore() {
    const storage = () => {
      try {
        return globalThis.sessionStorage ?? null;
      } catch {
        return null;
      }
    };
    return {
      read() {
        try {
          return storage()?.getItem(STORAGE_KEY) ?? null;
        } catch {
          return null;
        }
      },
      write(value) {
        try {
          storage()?.setItem(STORAGE_KEY, value);
        } catch {
        }
      },
      clear() {
        try {
          storage()?.removeItem(STORAGE_KEY);
        } catch {
        }
      }
    };
  }
  function keepCallAcrossPageLoads(transport, store) {
    const hooks = transport;
    const hasLiveCall = () => restore(store.read()) !== null;
    const connect = hooks._connect;
    if (typeof connect !== "function") {
      $e0900798b6cc045b$export$af88d00dbe7f521.warn("[voqalize] keepAcrossPageLoads is off: this pipecat transport has no _connect");
      return () => false;
    }
    hooks._connect = function(params) {
      let effective = params;
      if (!hasRequest(params)) {
        const saved2 = restore(store.read());
        if (saved2) effective = { ...isObject(params) ? params : {}, ...saved2 };
      }
      const request = hasRequest(effective) ? effective.webrtcRequestParams : this._webrtcRequest;
      const iceConfig = isObject(effective) ? effective.iceConfig : void 0;
      const saved = serialize(request, iceConfig);
      if (saved) store.write(JSON.stringify(saved));
      else store.clear();
      return connect.call(this, effective);
    };
    const stop = hooks.stop;
    if (typeof stop === "function") {
      hooks.stop = function(error) {
        if (isRefusal(error)) store.clear();
        return stop.call(this, error);
      };
    }
    const sendMessage = hooks.sendMessage;
    if (typeof sendMessage === "function") {
      hooks.sendMessage = function(message) {
        if (isObject(message) && message.type === DISCONNECT_BOT) store.clear();
        return sendMessage.call(this, message);
      };
    }
    return hasLiveCall;
  }
  function isObject(value) {
    return typeof value === "object" && value !== null;
  }
  function hasRequest(params) {
    return isObject(params) && isObject(params.webrtcRequestParams);
  }
  function isRefusal(error) {
    const status = isObject(error) ? error.status : void 0;
    return typeof status === "number" && status >= 400 && status < 500;
  }
  function serialize(request, iceConfig) {
    if (!isObject(request)) return null;
    const { endpoint, headers, requestData, timeout } = request;
    let url;
    if (typeof endpoint === "string") url = endpoint;
    else if (typeof URL !== "undefined" && endpoint instanceof URL) url = endpoint.toString();
    else return null;
    const saved = { webrtcRequestParams: { endpoint: url } };
    if (headers !== void 0 && headers !== null) {
      const pairs = headerPairs(headers);
      if (!pairs) return null;
      saved.webrtcRequestParams.headers = pairs;
    }
    if (requestData !== void 0) saved.webrtcRequestParams.requestData = requestData;
    if (typeof timeout === "number") saved.webrtcRequestParams.timeout = timeout;
    if (iceConfig !== void 0) saved.iceConfig = iceConfig;
    return saved;
  }
  function headerPairs(headers) {
    if (typeof Headers !== "undefined" && headers instanceof Headers) return [...headers.entries()];
    if (Array.isArray(headers)) return headers.map(([k, v]) => [String(k), String(v)]);
    if (isObject(headers)) return Object.entries(headers).map(([k, v]) => [k, String(v)]);
    return null;
  }
  function restore(raw) {
    if (!raw) return null;
    let saved;
    try {
      saved = JSON.parse(raw);
    } catch {
      return null;
    }
    const request = isObject(saved) ? saved.webrtcRequestParams : void 0;
    if (!isObject(request) || typeof request.endpoint !== "string") return null;
    const params = {
      webrtcRequestParams: {
        ...request,
        headers: request.headers ? new Headers(request.headers) : void 0
      }
    };
    if (saved.iceConfig !== void 0) params.iceConfig = saved.iceConfig;
    return params;
  }
  function isLive(track) {
    return !!track && track.readyState === "live";
  }
  function resolveDevice(devices, requestedId) {
    if (devices.length === 0) return void 0;
    if (!requestedId || requestedId === "default") {
      return devices.find((d) => d.deviceId === "default") ?? devices[0];
    }
    return devices.find((d) => d.deviceId === requestedId);
  }
  function syntheticDevice(kind, deviceId) {
    const info = { deviceId, groupId: "", kind, label: "" };
    return { ...info, toJSON: () => info };
  }
  var LOCAL_AUDIO_LEVEL_INTERVAL_MS = 100;
  var PEAK_DECAY = 4;
  function browserAudioContextFactory() {
    const scope = globalThis;
    const Context = scope.AudioContext ?? scope.webkitAudioContext;
    if (typeof Context !== "function") return null;
    return () => {
      try {
        return new Context({ latencyHint: "playback", sinkId: { type: "none" } });
      } catch {
        return new Context();
      }
    };
  }
  var LocalAudioLevelMeter = class {
    createContext;
    makeStream;
    onLevel;
    onNeedsGesture;
    onPeak;
    intervalMs;
    /** The capture track being measured — not the branch, which is ours. */
    source = null;
    branch = null;
    context = null;
    sourceNode = null;
    analyser = null;
    floatBuffer = null;
    byteBuffer = null;
    timer = null;
    held = 0;
    needsGesture = false;
    /** Set when building a context failed, so a broken engine is not retried every tick. */
    unavailable = false;
    onStateChange = () => this.syncNeedsGesture();
    constructor(options) {
      this.createContext = options.createContext;
      this.makeStream = options.makeStream;
      this.onLevel = options.onLevel;
      this.onNeedsGesture = options.onNeedsGesture;
      this.onPeak = options.onPeak;
      this.intervalMs = options.intervalMs ?? LOCAL_AUDIO_LEVEL_INTERVAL_MS;
    }
    /** True while the context exists but the autoplay policy is holding it. */
    get waitingForGesture() {
      return this.needsGesture;
    }
    /** True while a track is attached and its context is running: levels are real readings. */
    get measuring() {
      return !!this.source && !!this.analyser && this.context?.state === "running";
    }
    /** Measure `track`, or stop measuring altogether with `null`. */
    measure(track) {
      if (track === this.source) return;
      if (!track || !this.createContext || !this.makeStream || this.unavailable) {
        this.stop();
        return;
      }
      const context = this.ensureContext();
      if (!context) return;
      this.detachBranch();
      let branch = null;
      try {
        branch = track.clone();
        branch.enabled = true;
        const node = context.createMediaStreamSource(this.makeStream([branch]));
        node.connect(this.ensureAnalyser(context));
        this.source = track;
        this.branch = branch;
        this.sourceNode = node;
      } catch {
        if (branch) safeStop(branch);
        this.stop();
        return;
      }
      this.held = 0;
      if (!this.timer) this.timer = setInterval(() => this.tick(), this.intervalMs);
      this.resume();
    }
    /**
     * Ask a held context to run. The manager calls this synchronously inside a
     * user gesture — the only place the autoplay policy lets it succeed — and the
     * meter calls it once on start, which is enough wherever a gesture already
     * happened or capture alone is allowed to start audio.
     */
    resume() {
      const context = this.context;
      if (!context || context.state === "running" || context.state === "closed") return;
      try {
        context.resume().then(
          () => this.syncNeedsGesture(),
          () => this.syncNeedsGesture()
        );
      } catch {
      }
      this.syncNeedsGesture();
    }
    /** Tear everything down: the branch, the graph, the timer and the context. */
    stop() {
      if (this.timer) clearInterval(this.timer);
      this.timer = null;
      this.detachBranch();
      try {
        this.analyser?.disconnect();
      } catch {
      }
      this.analyser = null;
      this.floatBuffer = null;
      this.byteBuffer = null;
      const context = this.context;
      this.context = null;
      if (context) {
        context.removeEventListener("statechange", this.onStateChange);
        try {
          void context.close().catch(() => void 0);
        } catch {
        }
      }
      this.held = 0;
      this.syncNeedsGesture();
    }
    ensureContext() {
      if (this.context && this.context.state !== "closed") return this.context;
      if (this.context) this.stop();
      try {
        const context = this.createContext?.() ?? null;
        if (!context) throw new Error("no AudioContext");
        context.addEventListener("statechange", this.onStateChange);
        this.context = context;
        return context;
      } catch {
        this.unavailable = true;
        this.stop();
        return null;
      }
    }
    /**
     * The analyser's window covers the whole poll interval, so no peak between
     * two reads is missed: the smallest power of two at least `sampleRate ×
     * interval` samples long — 8192 at 48 kHz and 100 ms, which overlaps the
     * previous read by about 70 ms. The overlap re-counts a peak at most once
     * more, which the quarter-decay hold would have carried anyway.
     */
    ensureAnalyser(context) {
      if (this.analyser) return this.analyser;
      const analyser = context.createAnalyser();
      const wanted = Math.ceil(context.sampleRate * this.intervalMs / 1e3);
      let size = 32;
      while (size < wanted && size < 32768) size *= 2;
      analyser.fftSize = size;
      analyser.smoothingTimeConstant = 0;
      this.analyser = analyser;
      if (typeof analyser.getFloatTimeDomainData === "function") {
        this.floatBuffer = new Float32Array(size);
      } else {
        this.byteBuffer = new Uint8Array(size);
      }
      return analyser;
    }
    tick() {
      const analyser = this.analyser;
      if (!analyser || this.context?.state !== "running") return;
      let peak = 0;
      const precise = !!(this.floatBuffer && analyser.getFloatTimeDomainData);
      if (this.floatBuffer && analyser.getFloatTimeDomainData) {
        analyser.getFloatTimeDomainData(this.floatBuffer);
        for (const sample of this.floatBuffer) {
          const magnitude = Math.abs(sample);
          if (magnitude > peak) peak = magnitude;
        }
      } else if (this.byteBuffer) {
        analyser.getByteTimeDomainData(this.byteBuffer);
        for (const sample of this.byteBuffer) {
          const magnitude = Math.abs(sample - 128) / 128;
          if (magnitude > peak) peak = magnitude;
        }
      }
      const level = Math.min(1, Math.max(peak, this.held));
      this.held = level / PEAK_DECAY;
      this.onLevel(level);
      this.onPeak?.(peak, precise);
    }
    detachBranch() {
      try {
        this.sourceNode?.disconnect();
      } catch {
      }
      this.sourceNode = null;
      if (this.branch) safeStop(this.branch);
      this.branch = null;
      this.source = null;
    }
    syncNeedsGesture() {
      const state = this.context?.state;
      const needed = !!state && state !== "running" && state !== "closed";
      if (needed === this.needsGesture) return;
      this.needsGesture = needed;
      this.onNeedsGesture?.(needed);
    }
  };
  function safeStop(track) {
    try {
      track.stop();
    } catch {
    }
  }
  var INITIAL_CONNECTION = {
    state: "disconnected",
    uplink: "unknown",
    downlink: "unknown"
  };
  var CallHealthStore = class {
    current;
    listeners = /* @__PURE__ */ new Set();
    constructor(initial) {
      this.current = freeze(initial);
    }
    get snapshot() {
      return this.current;
    }
    subscribe(listener) {
      this.listeners.add(listener);
      this.call(listener, this.current);
      return () => {
        this.listeners.delete(listener);
      };
    }
    update(patch) {
      let changed = false;
      const next = { ...this.current };
      for (const key of Object.keys(patch)) {
        const value = patch[key];
        if (value === void 0) continue;
        if (sameValue(this.current[key], value)) continue;
        next[key] = value;
        changed = true;
      }
      if (!changed) return;
      this.current = freeze(next);
      for (const listener of [...this.listeners]) this.call(listener, this.current);
    }
    clear() {
      this.listeners.clear();
    }
    call(listener, health) {
      try {
        listener(health);
      } catch (error) {
        setTimeout(() => {
          throw error;
        }, 0);
      }
    }
  };
  function sameValue(a, b) {
    if (a === b) return true;
    if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    const left = a;
    const right = b;
    const keys = Object.keys(left).filter((k) => left[k] !== void 0);
    if (keys.length !== Object.keys(right).filter((k) => right[k] !== void 0).length) return false;
    return keys.every((k) => sameValue(left[k], right[k]));
  }
  function freeze(value) {
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      Object.freeze(value);
      for (const inner of Object.values(value)) freeze(inner);
    }
    return value;
  }
  var TRAIT_PATTERNS = [
    [
      "loopback",
      /stereo mix|what u hear|wave out mix|vb-audio|cable output|voicemeeter|blackhole|background music|soundflower|loopback audio|mezcla est[eé]reo|mixage st[eé]r[eé]o|stereomix/i
    ],
    [
      "virtual",
      /nvidia broadcast|\bcamo\b|droidcam|iriun|\bobs\b|obs virtual|snap camera|manycam|xsplit|epoccam|krisp|steam streaming|nomachine|virtual/i
    ],
    ["bluetooth-handsfree", /hands-?free|\bhfp\b|headset \(.*hands|bluetooth.*headset|\bAG audio\b/i],
    [
      "display-audio",
      /hdmi|displayport|display audio|\bdp\b audio|nvidia high definition|amd high definition|intel\(r\) display/i
    ]
  ];
  var BLUETOOTH_INPUT = /bluetooth|airpods/i;
  function traitsOf(label, input = false) {
    if (!label) return [];
    const traits = [];
    for (const [trait, pattern] of TRAIT_PATTERNS) if (pattern.test(label)) traits.push(trait);
    if (input && BLUETOOTH_INPUT.test(label) && !traits.includes("bluetooth-handsfree"))
      traits.push("bluetooth-handsfree");
    return traits.includes("loopback") ? traits.filter((t) => t !== "virtual") : traits;
  }
  function describeDevice(deviceId, label, input = false) {
    return { deviceId, label, traits: traitsOf(label, input) };
  }
  function rawError(error) {
    const source = error?.details?.sourceError ?? error;
    if (source && typeof source === "object") {
      const { name, message } = source;
      return { name: String(name ?? "Error"), message: String(message ?? "") };
    }
    return { name: "Error", message: String(source) };
  }
  var SYSTEM_DENIAL = /denied by system|system denied|by the system|operating system/i;
  var DISMISSED = /dismiss/i;
  var POLICY = /policy|administrator|enterprise/i;
  function classifyCaptureError(error, kind, env) {
    const raw = rawError(error);
    return { ...classifyRaw(raw, kind, env), error: raw };
  }
  function classifyRaw(raw, kind, env) {
    switch (raw.name) {
      case "NotAllowedError":
      case "PermissionDeniedError":
      case "SecurityError":
        return classifyDenial(raw, env, kind);
      case "NotReadableError":
      case "TrackStartError":
      case "AbortError":
        return withFixes({ code: "already-in-use" }, kind);
      case "NotFoundError":
      case "DevicesNotFoundError":
      case "OverconstrainedError":
      case "ConstraintNotSatisfiedError":
        return withFixes({ code: "not-found" }, kind);
      case "TypeError":
      case "NotSupportedError":
        return withFixes({ code: "not-supported" }, kind);
      default:
        return withFixes({ code: "unknown" }, kind);
    }
  }
  function classifyDenial(raw, env, kind) {
    const blocked = (by) => withFixes({ code: "blocked", by }, kind);
    if (env.framePolicyBlocked) return blocked("page");
    if (SYSTEM_DENIAL.test(raw.message)) return blocked("os");
    if (env.permission === "granted") return blocked("os");
    if (env.inAppBrowser) return blocked("in-app-browser");
    if (POLICY.test(raw.message)) return blocked("policy");
    if (DISMISSED.test(raw.message)) return withFixes({ code: "prompt-dismissed" }, kind);
    if (env.permission === "denied") return blocked("user");
    return blocked("unknown");
  }
  function withFixes(problem, kind) {
    return { problem, fixes: fixesFor(problem, kind) };
  }
  function fixesFor(problem, kind, traits = []) {
    if (kind === "screen") {
      switch (problem.code) {
        case "blocked":
          break;
        case "already-in-use":
          return ["close-other-apps"];
        default:
          return [];
      }
    }
    switch (problem.code) {
      case "blocked":
        switch (problem.by) {
          case "user":
            return ["allow-in-browser"];
          case "os":
            return ["allow-in-os-settings"];
          case "page":
            return ["fix-page-embedding"];
          case "in-app-browser":
            return ["open-in-browser"];
          case "policy":
            return ["contact-admin"];
          default:
            return ["allow-in-browser", "allow-in-os-settings", "open-in-browser"];
        }
      case "prompt-dismissed":
        return ["ask-again"];
      case "already-in-use":
        return ["close-other-apps", "choose-another-device"];
      case "unknown":
        return ["ask-again", "choose-another-device"];
      case "not-found":
        return ["connect-a-device", "choose-another-device"];
      case "no-signal":
        if (kind === "cam") {
          return traits.includes("virtual") ? ["start-camera-app", "choose-another-device"] : ["open-camera-shutter", "choose-another-device"];
        }
        return [
          "unmute-hardware",
          "raise-input-volume",
          "allow-in-os-settings",
          "choose-another-device"
        ];
      case "interrupted":
        return kind === "cam" ? ["close-other-apps", "choose-another-device"] : ["close-other-apps", "unmute-hardware", "choose-another-device"];
      case "not-supported":
        return ["open-in-browser"];
    }
  }
  var IN_APP_BROWSER = /FBAN|FBAV|FB_IAB|Instagram|LinkedInApp|Line\/|MicroMessenger|Snapchat|TikTok|musical_ly|Twitter|Pinterest|GSA\//i;
  function isInAppBrowser(userAgent) {
    return !!userAgent && IN_APP_BROWSER.test(userAgent);
  }
  function browserFramePolicy() {
    const doc = globalThis.document;
    const policy = doc?.permissionsPolicy ?? doc?.featurePolicy;
    if (!policy || typeof policy.allowsFeature !== "function") return null;
    return (feature) => {
      try {
        return policy.allowsFeature?.(feature) !== false;
      } catch {
        return true;
      }
    };
  }
  var PlayoutGuard = class {
    constructor(element, options) {
      this.element = element;
      this.options = options;
      this.fastWindowMs = options.fastWindowMs ?? 2e3;
      this.fastPollMs = options.fastPollMs ?? 100;
      this.fastStillMs = options.fastStillMs ?? 120;
      this.fastMinPackets = options.fastMinPackets ?? 5;
      this.pollMs = options.pollMs ?? 250;
      this.stillMs = options.stillMs ?? 300;
      this.minPackets = options.minPackets ?? 10;
      this.maxRecoveries = options.maxRecoveries ?? 5;
      this.backoffMs = options.backoffMs ?? 500;
      this.now = options.now ?? (() => Date.now());
      element.addEventListener?.("error", this.onError);
      this.schedule();
    }
    element;
    options;
    fastWindowMs;
    fastPollMs;
    fastStillMs;
    fastMinPackets;
    pollMs;
    stillMs;
    minPackets;
    maxRecoveries;
    backoffMs;
    now;
    timer = null;
    reading = false;
    stopped = false;
    /** The `srcObject` the guard last saw, and the one it put there itself. */
    source = null;
    own = null;
    recoveries = 0;
    lastRecoveryAt = 0;
    /** An `error` that arrived inside the backoff, answered once it has passed. */
    pendingError = false;
    /** False once an engine's stats are found to lack a counter, for this source. */
    stallSupported = true;
    /** When the tight window ends; null until the source's packets start. */
    fastUntil = null;
    attachedAt = 0;
    lastSamples = -1;
    lastMovedAt = 0;
    stillReads = 0;
    packetsWhenStill = 0;
    /**
     * One task later: Chrome pauses the element after its `error`, and a
     * re-attach made inside the event would be undone by that pause.
     */
    onError = () => {
      setTimeout(() => {
        if (this.stopped) return;
        this.syncSource();
        if (errorCode(this.element.error) === null || errorCode(this.element.error) === 1) return;
        this.pendingError = true;
        this.answerPendingError();
      }, 0);
    };
    stop() {
      this.stopped = true;
      this.element.removeEventListener?.("error", this.onError);
      if (this.timer) clearTimeout(this.timer);
      this.timer = null;
    }
    schedule() {
      if (this.stopped) return;
      const fast = this.fastUntil === null || this.now() < this.fastUntil;
      this.timer = setTimeout(
        () => {
          void this.check().finally(() => this.schedule());
        },
        fast ? this.fastPollMs : this.pollMs
      );
    }
    /** One tick. Public so a test can drive it without a timer. */
    async check() {
      if (this.reading || this.stopped) return;
      this.syncSource();
      this.answerPendingError();
      const track = this.liveAudioTrack();
      const source = this.options.stats();
      if (!track || !source || !this.stallSupported || this.element.paused) {
        this.resetStall();
        return;
      }
      const attached = this.source;
      this.reading = true;
      let report;
      try {
        report = await source();
      } catch {
        report = null;
      } finally {
        this.reading = false;
      }
      this.syncSource();
      if (this.stopped || this.source !== attached || this.element.paused) {
        this.resetStall();
        return;
      }
      const inbound = report ? findInbound(report, track.id) : null;
      if (!inbound) return;
      const samples = inbound.totalSamplesReceived;
      const packets = inbound.packetsReceived;
      if (typeof samples !== "number" || typeof packets !== "number") {
        this.stallSupported = false;
        return;
      }
      const at = this.now();
      if (this.fastUntil === null && packets > 0) this.fastUntil = at + this.fastWindowMs;
      if (samples !== this.lastSamples) {
        this.lastSamples = samples;
        this.lastMovedAt = at;
        this.stillReads = 0;
        this.packetsWhenStill = packets;
        return;
      }
      this.stillReads += 1;
      const fast = this.fastUntil !== null && at < this.fastUntil;
      const stillMs = fast ? this.fastStillMs : this.stillMs;
      const minPackets = fast ? this.fastMinPackets : this.minPackets;
      if (this.stillReads < 2) return;
      if (at - this.lastMovedAt < stillMs || at - this.attachedAt < stillMs) return;
      if (packets - this.packetsWhenStill < minPackets) return;
      if (!this.mayRecover(at)) return;
      this.recover("stalled");
    }
    /**
     * Notice a source the guard did not put there. Read by identity on every
     * tick and before every recovery, because engines differ on when (and
     * whether) a source change fires `loadstart`.
     */
    syncSource() {
      const current = this.element.srcObject ?? null;
      if (current === this.source) return;
      this.source = current;
      if (current !== null && current === this.own) return;
      this.own = null;
      this.recoveries = 0;
      this.lastRecoveryAt = 0;
      this.pendingError = false;
      this.stallSupported = true;
      this.fastUntil = null;
      this.attachedAt = this.now();
      this.resetStall();
    }
    answerPendingError() {
      if (!this.pendingError) return;
      if (errorCode(this.element.error) === null) {
        this.pendingError = false;
        return;
      }
      if (!this.mayRecover(this.now())) return;
      this.pendingError = false;
      this.recover("error");
    }
    mayRecover(at) {
      if (this.recoveries >= this.maxRecoveries) return false;
      if (this.recoveries === 0) return true;
      return at - this.lastRecoveryAt >= this.backoffMs * 2 ** (this.recoveries - 1);
    }
    recover(reason) {
      const source = this.element.srcObject;
      if (!source || typeof source.getTracks !== "function") return;
      const tracks = source.getTracks().filter((t) => t.readyState === "live");
      if (!tracks.some((t) => t.kind === "audio")) return;
      const stream = this.options.makeStream(tracks);
      this.recoveries += 1;
      this.lastRecoveryAt = this.now();
      this.own = stream;
      this.source = stream;
      this.fastUntil = null;
      this.attachedAt = this.now();
      this.resetStall();
      this.element.srcObject = stream;
      this.options.play(this.element);
      this.options.onRecovered?.(reason);
    }
    resetStall() {
      this.lastSamples = -1;
      this.lastMovedAt = this.now();
      this.stillReads = 0;
      this.packetsWhenStill = 0;
    }
    liveAudioTrack() {
      const source = this.element.srcObject;
      if (!source || typeof source.getAudioTracks !== "function") return void 0;
      return source.getAudioTracks().find((t) => t.readyState === "live");
    }
  };
  function findInbound(report, trackId) {
    let match = null;
    const audio2 = [];
    report.forEach((stat) => {
      if (stat.type !== "inbound-rtp" || stat.kind !== "audio") return;
      audio2.push(stat);
      if (stat.trackIdentifier === trackId) match = stat;
    });
    return match ?? (audio2.length === 1 ? audio2[0] ?? null : null);
  }
  function errorCode(error) {
    if (!error) return null;
    const code = error.code;
    return typeof code === "number" ? code : 0;
  }
  var ENCODING_POLICY = {
    audio: {
      contentHint: "speech",
      degradationPreference: "maintain-framerate",
      maxFramerate: 0,
      maxBitrate: 32e3
    },
    video: {
      contentHint: "motion",
      degradationPreference: "maintain-framerate",
      maxFramerate: 30,
      maxBitrate: 6e5
    },
    screenVideo: {
      contentHint: "detail",
      degradationPreference: "maintain-resolution",
      maxFramerate: 5,
      maxBitrate: 15e5
    }
  };
  var CAMERA_CONSTRAINTS = {
    width: { ideal: 640 },
    height: { ideal: 360 },
    frameRate: { ideal: ENCODING_POLICY.video.maxFramerate }
  };
  var SCREEN_CONSTRAINTS = {
    width: { max: 1920 },
    height: { max: 1080 },
    frameRate: { ideal: ENCODING_POLICY.screenVideo.maxFramerate }
  };
  var HEALTH_TIMINGS = {
    silentAtJoinMs: 2500,
    degradedAfterMs: 6e3,
    heardAfterMs: 300,
    heardGapMs: 1e3,
    interruptedReopens: 3,
    interruptionRunMs: 6e4,
    speakerRecoveringMs: 1500
  };
  var SILENT_PEAK = 1 / 32768;
  var GESTURE_EVENTS = ["pointerdown", "keydown"];
  var LOCAL_PARTICIPANT = { id: "local", name: "", local: true };
  var VoqalizeMediaManager = class {
    mediaDevices;
    visibility;
    audioConstraints;
    releaseMicOnDisable;
    releaseCamOnDisable;
    mutedRecoveryMs;
    publishWatchdogMs;
    publishWatchdog = null;
    deviceChangeDebounceMs;
    fallbackToDefaultDevice;
    options = null;
    callbacks = {};
    userAudioCallback = null;
    localTrackChangedHandler = null;
    micEnabled = true;
    camEnabled = false;
    initialized = false;
    connected = false;
    destroyed = false;
    queueTail = Promise.resolve();
    /** The `getUserMedia` slots — the only ones that name a device or can be re-acquired. */
    slots;
    /** The `getDisplayMedia` slot. Kept apart from `slots` so no device-oriented loop can reach it. */
    screen;
    /**
     * The in-flight screen-share acquisition, install included.
     *
     * This single field is the fix for the confirmed bug in the prior attempt
     * (SPEC.md § Prior art): there, two concurrent `enableScreenShare(true)`
     * callers shared the `getDisplayMedia` promise but each queued its own
     * install, both passed an `isLive` guard taken before anything was
     * installed, and the second install saw a live track and stopped the stream
     * — the very stream the first had just published. Sharing the *whole*
     * operation, not just the prompt, means the second caller performs no
     * install at all and there is exactly one screen track to stop.
     */
    screenRequest = null;
    selectedMicInfo = {};
    selectedCamInfo = {};
    selectedSpeakerInfo = {};
    selectedSpeakerId = "default";
    outputElements = /* @__PURE__ */ new Set();
    /** Elements the browser has refused to play. Membership *is* the blocked state. */
    blockedElements = /* @__PURE__ */ new Set();
    playbackBlockedReported = false;
    gestures;
    gesturesArmed = false;
    /**
     * The retry, run synchronously inside the gesture's own event: awaiting
     * anything first would leave the activation window the browser grants it.
     * The level meter's `AudioContext` is held by the same autoplay policy, so it
     * is resumed from the same gesture.
     */
    onGesture = () => {
      void this.resumePlayback();
      this.levelMeter.resume();
    };
    /** Decision 7: the local level, measured on a clone of the capture track. */
    levelMeter;
    onPlaybackBlockedCallback;
    onPlaybackRecoveredCallback;
    playoutGuardOptions;
    makeStream;
    guards = /* @__PURE__ */ new Map();
    statsSource = null;
    healthStore;
    timings;
    permissions;
    permissionReadings = {
      audio: "unknown",
      video: "unknown"
    };
    permissionUnwatch = [];
    userAgent;
    framePolicy;
    supported;
    serverSignal = "unmeasured";
    /** What the voice runtime sees of the camera: `caller-video`, or unmeasured when it has not said. */
    camServer = "unmeasured";
    speakerRecovered = null;
    /** The one pending re-judge of a silence window; see `armSilenceCheck`. */
    silenceTimer = null;
    speakerStalledUntil = 0;
    speakerTimer = null;
    deviceChangeTimer = null;
    onDeviceChange = () => this.scheduleDeviceChange();
    onVisibilityChange = () => {
      if (this.visibility?.visibilityState !== "visible") return;
      for (const slot of Object.values(this.slots)) {
        if (slot.capture?.muted) this.scheduleMutedRecovery(slot, slot.capture, 0);
      }
    };
    constructor(options = {}) {
      const mediaDevices = options.mediaDevices ?? globalThis.navigator?.mediaDevices;
      this.supported = !!mediaDevices;
      this.mediaDevices = mediaDevices ?? unsupportedMediaDevices();
      this.visibility = options.visibility ?? (typeof document !== "undefined" ? document : void 0);
      this.audioConstraints = { ...options.audioConstraints ?? {} };
      this.releaseMicOnDisable = options.releaseMicOnDisable ?? false;
      this.releaseCamOnDisable = options.releaseCamOnDisable ?? true;
      this.mutedRecoveryMs = options.mutedRecoveryMs ?? 5e3;
      this.publishWatchdogMs = options.publishWatchdogMs ?? 500;
      this.deviceChangeDebounceMs = options.deviceChangeDebounceMs ?? 250;
      this.fallbackToDefaultDevice = options.fallbackToDefaultDevice ?? true;
      this.gestures = options.gestures ?? (typeof document !== "undefined" ? document : void 0);
      this.onPlaybackBlockedCallback = options.onPlaybackBlocked;
      this.onPlaybackRecoveredCallback = options.onPlaybackRecovered;
      this.playoutGuardOptions = options.playoutGuard;
      this.makeStream = options.makeStream ?? (typeof MediaStream === "function" ? (tracks) => new MediaStream(tracks) : void 0);
      this.levelMeter = new LocalAudioLevelMeter({
        createContext: options.createAudioContext === void 0 ? browserAudioContextFactory() : options.createAudioContext,
        makeStream: this.makeStream,
        intervalMs: options.localAudioLevelIntervalMs,
        onLevel: (level) => this.callbacks.onLocalAudioLevel?.(level),
        onPeak: (peak, precise) => this.observeMicPeak(peak, precise),
        onNeedsGesture: () => {
          this.syncGestures();
          this.evaluateMic();
        }
      });
      this.timings = { ...HEALTH_TIMINGS, ...options.healthTimings ?? {} };
      const nav = globalThis.navigator;
      this.permissions = options.permissions === void 0 ? nav?.permissions ?? null : options.permissions;
      this.userAgent = options.userAgent ?? nav?.userAgent;
      this.framePolicy = options.framePolicy === void 0 ? browserFramePolicy() : options.framePolicy;
      this.slots = {
        audio: newSlot("audio", "audio", "audioinput", true, true),
        video: newSlot("video", "video", "videoinput", true, false)
      };
      this.screen = newSlot("screenVideo", "video", "videoinput", false, false);
      this.healthStore = new CallHealthStore({
        mic: { state: "off" },
        cam: { state: "off" },
        speaker: { state: "idle", device: null },
        screen: this.mediaDevices.getDisplayMedia ? { state: "off" } : { state: "not-supported" },
        connection: INITIAL_CONNECTION
      });
    }
    /** Every slot, in transceiver order: 0 audio, 1 camera, 2 screen (SPEC.md § Ground truth). */
    allSlots() {
      return [this.slots.audio, this.slots.video, this.screen];
    }
    // ---------------------------------------------------------------- options
    setUserAudioCallback(userAudioCallback) {
      this.userAudioCallback = userAudioCallback;
    }
    setClientOptions(options, override = false) {
      if (this.options && !override) return;
      this.options = options;
      this.callbacks = options.callbacks ?? {};
      this.micEnabled = options.enableMic ?? true;
      this.camEnabled = options.enableCam ?? false;
      this.slots.audio.desired = this.micEnabled;
      this.slots.video.desired = this.camEnabled;
    }
    /** @internal `attachTrackChangedHandler()` subscribes through this. */
    setLocalTrackChangedHandler(handler) {
      this.localTrackChangedHandler = handler;
    }
    // -------------------------------------------------------------- lifecycle
    async initialize() {
      if (this.destroyed) throw new Error("VoqalizeMediaManager has been destroyed");
      if (!this.initialized) {
        this.mediaDevices.addEventListener?.("devicechange", this.onDeviceChange);
        this.visibility?.addEventListener("visibilitychange", this.onVisibilityChange);
        this.watchPermissions();
        this.initialized = true;
      }
      await this.enqueue(async () => {
        await this.ensureDesired();
        await this.publishDeviceLists();
      });
    }
    async connect() {
      if (!this.initialized) await this.initialize();
      this.connected = true;
      await this.enqueue(async () => {
        await this.ensureDesired();
        for (const slot of this.allSlots()) {
          if (isLive(slot.capture)) await this.republish(slot);
        }
      });
    }
    async disconnect() {
      this.connected = false;
      await this.enqueue(async () => {
        this.screen.desired = false;
        for (const slot of this.allSlots()) await this.release(slot);
      });
    }
    /**
     * Release every device and listener for good. Internal: pipecat's lifecycle
     * is `disconnect()`, and a manager that is dropped is collected.
     *
     * @internal
     */
    async destroy() {
      if (this.destroyed) return;
      await this.disconnect();
      this.mediaDevices.removeEventListener?.("devicechange", this.onDeviceChange);
      this.visibility?.removeEventListener("visibilitychange", this.onVisibilityChange);
      if (this.deviceChangeTimer) clearTimeout(this.deviceChangeTimer);
      this.deviceChangeTimer = null;
      for (const slot of this.allSlots()) this.clearMutedTimer(slot);
      this.stopPublishWatchdog();
      for (const guard of this.guards.values()) guard.stop();
      this.guards.clear();
      this.blockedElements.clear();
      this.levelMeter.stop();
      for (const unwatch of this.permissionUnwatch.splice(0)) unwatch();
      if (this.speakerTimer) clearTimeout(this.speakerTimer);
      this.speakerTimer = null;
      if (this.silenceTimer) clearTimeout(this.silenceTimer);
      this.silenceTimer = null;
      this.healthStore.clear();
      this.armGestures(false);
      this.statsSource = null;
      this.outputElements.clear();
      this.destroyed = true;
      this.initialized = false;
    }
    // ----------------------------------------------------- inert for this transport
    async userStartedSpeaking() {
      return void 0;
    }
    bufferBotAudio(_data, _id) {
      return void 0;
    }
    // ----------------------------------------------------------------- devices
    async getAllMics() {
      return this.devicesOfKind("audioinput");
    }
    async getAllCams() {
      return this.devicesOfKind("videoinput");
    }
    async getAllSpeakers() {
      return this.devicesOfKind("audiooutput");
    }
    async updateMic(micId) {
      await this.enqueue(() => this.selectInput(this.slots.audio, micId || "default"));
    }
    async updateCam(camId) {
      await this.enqueue(() => this.selectInput(this.slots.video, camId || "default"));
    }
    async updateSpeaker(speakerId) {
      await this.enqueue(async () => {
        const requested = speakerId || "default";
        const speakers = await this.getAllSpeakers();
        const found = resolveDevice(speakers, requested);
        if (requested !== "default" && !found) {
          throw this.reportError(
            new DOMException(`Audio output device '${requested}' was not found`, "NotFoundError"),
            ["speaker"]
          );
        }
        this.selectedSpeakerId = requested;
        this.selectedSpeakerInfo = found ?? syntheticDevice("audiooutput", requested);
        this.speakerRecovered = null;
        await this.applySinkToAll(requested);
        this.refreshSpeaker();
        if ("deviceId" in this.selectedSpeakerInfo) {
          this.callbacks.onSpeakerUpdated?.(this.selectedSpeakerInfo);
        }
      });
    }
    get selectedMic() {
      return this.selectedMicInfo;
    }
    get selectedCam() {
      return this.selectedCamInfo;
    }
    get selectedSpeaker() {
      return this.selectedSpeakerInfo;
    }
    /**
     * Hand the manager the element the agent plays on. Returns the unbind.
     *
     * SmallWebRTCTransport owns no playback element, so this is where the
     * manager's output work happens: the element follows `updateSpeaker()`; a
     * `play()` the browser refuses is retried on the user's next tap or key;
     * and an element that stops playing the agent's track while it is arriving
     * is re-attached (`playoutGuard.ts`). The app still sets `srcObject`.
     */
    bindOutputElement(element) {
      this.outputElements.add(element);
      this.guard(element);
      void this.applySink(element, this.selectedSpeakerId).catch((error) => {
        this.reportError(error, ["speaker"]);
      }).then(() => this.ensurePlaying(element)).then(() => this.refreshSpeaker());
      this.refreshSpeaker();
      return () => {
        this.outputElements.delete(element);
        this.guards.get(element)?.stop();
        this.guards.delete(element);
        if (this.blockedElements.delete(element)) this.publishPlaybackBlocked();
        this.refreshSpeaker();
      };
    }
    /**
     * @internal
     * Lend the guard the peer connection's stats. `createVoqalizeTransport()`
     * does this; an app wiring the manager by hand calls
     * `attachTrackChangedHandler()`, which does it too. Without it the guard
     * still answers the element's `error`, a second later than it could.
     */
    setStatsSource(source) {
      this.statsSource = source;
    }
    guard(element) {
      if (this.playoutGuardOptions === false || !this.makeStream || this.guards.has(element)) return;
      const makeStream = this.makeStream;
      this.guards.set(
        element,
        new PlayoutGuard(element, {
          ...this.playoutGuardOptions,
          stats: () => this.statsSource,
          makeStream,
          play: (el) => void this.ensurePlaying(el),
          onRecovered: (reason) => {
            this.speakerStalled();
            this.onPlaybackRecoveredCallback?.(reason);
          }
        })
      );
    }
    /**
     * @internal
     * True while the browser is refusing to play at least one bound element.
     *
     * Autoplay is the failure where every other number looks healthy — frames
     * encode, packets arrive, `getStats()` is green — and the person on the call
     * hears silence. Nothing else in the stack reports it, so this does.
     */
    get playbackBlocked() {
      return this.blockedElements.size > 0;
    }
    /**
     * @internal
     * Retry playback on every element the browser refused. Returns true when
     * they are all playing. The manager calls this from the next user gesture
     * on the page (`armGestures`), so no app has to.
     *
     * It must run synchronously inside the gesture, with nothing awaited before
     * it. This is the same constraint `getDisplayMedia` has and it is why, like
     * that call, it is deliberately *not* put on the mutation queue: queueing
     * would push the `play()` outside the activation window the browser grants
     * the gesture, and the retry would be refused for exactly the reason it is
     * being retried.
     */
    async resumePlayback() {
      const blocked = [...this.blockedElements];
      await Promise.all(blocked.map((element) => this.ensurePlaying(element)));
      return !this.playbackBlocked;
    }
    /**
     * Attempt playback, and classify a refusal rather than swallowing it.
     *
     * - `NotAllowedError` is the autoplay policy. It is not an error the app can
     *   fix and not a device failure — it needs a gesture — so the element is
     *   retried on the next one, and the device-error channel stays clean.
     * - `AbortError` is a `play()` interrupted by a new `load()`/`srcObject`,
     *   which is routine when a track is swapped mid-call. Ignored on purpose.
     * - Anything else is a real playback fault and is reported as a speaker
     *   device error.
     */
    async ensurePlaying(element) {
      if (typeof element.play !== "function") return;
      try {
        await element.play();
        if (this.blockedElements.delete(element)) this.publishPlaybackBlocked();
      } catch (error) {
        const name = error instanceof Error ? error.name : "";
        if (name === "AbortError") return;
        if (name === "NotAllowedError" || name === "SecurityError") {
          const wasBlocked = this.blockedElements.has(element);
          this.blockedElements.add(element);
          if (!wasBlocked) this.publishPlaybackBlocked();
          return;
        }
        this.reportError(error, ["speaker"]);
      }
    }
    /** Edge-triggered, and keeps the gesture retry armed exactly while something is blocked. */
    publishPlaybackBlocked() {
      const blocked = this.playbackBlocked;
      this.syncGestures();
      this.refreshSpeaker();
      if (blocked === this.playbackBlockedReported) return;
      this.playbackBlockedReported = blocked;
      this.onPlaybackBlockedCallback?.(blocked);
    }
    /** Armed while anything needs a gesture: a refused element, or a held level meter. */
    syncGestures() {
      this.armGestures(
        !this.destroyed && (this.playbackBlocked || this.levelMeter.waitingForGesture)
      );
    }
    /**
     * Listen for the gestures that grant playback (`pointerdown` and `keydown`,
     * the activation-triggering events every engine shares) in the capture
     * phase, so an app that stops propagation does not swallow the retry.
     */
    armGestures(arm) {
      if (!this.gestures || arm === this.gesturesArmed) return;
      this.gesturesArmed = arm;
      for (const type of GESTURE_EVENTS) {
        if (arm) this.gestures.addEventListener(type, this.onGesture, true);
        else this.gestures.removeEventListener(type, this.onGesture, true);
      }
    }
    // ----------------------------------------------------------------- capture
    async enableMic(enable) {
      this.micEnabled = enable;
      await this.setDesired(this.slots.audio, enable, this.releaseMicOnDisable);
    }
    async enableCam(enable) {
      this.camEnabled = enable;
      await this.setDesired(this.slots.video, enable, this.releaseCamOnDisable);
    }
    /**
     * One body for both device slots. The only difference between mic and camera
     * is what a *disable* means: a held-but-disabled mic re-enables instantly and
     * costs nothing visible, while a held-but-disabled camera leaves the hardware
     * indicator lit — a user who turned their camera off and still sees the light
     * is right to conclude we are lying to them. Hence `releaseCamOnDisable`
     * defaults true and `releaseMicOnDisable` defaults false.
     */
    async setDesired(slot, enable, releaseOnDisable) {
      slot.desired = enable;
      await this.enqueue(async () => {
        if (enable) {
          if (!isLive(slot.capture)) {
            try {
              await this.acquire([slot]);
            } catch {
            }
            return;
          }
          const wasEnabled = slot.published?.enabled ?? false;
          this.setSlotEnabled(slot, true);
          if (!wasEnabled) this.resumeCaptureHealth(slot);
          if (!wasEnabled && slot.published) this.announceStarted(slot, slot.published);
        } else if (slot.capture) {
          if (releaseOnDisable) {
            await this.release(slot);
          } else {
            const published = slot.published;
            const wasEnabled = published?.enabled ?? false;
            this.setSlotEnabled(slot, false);
            this.settleCaptureHealth(slot);
            if (wasEnabled && published) this.announceStopped(slot, published);
          }
        } else if (slot.health.state !== "off") {
          this.setCaptureHealth(slot, { state: "off" });
        }
      });
    }
    enableScreenShare(enable, hints) {
      if (!enable) {
        this.screen.desired = false;
        return this.enqueue(() => this.release(this.screen));
      }
      if (hints?.displaySurface === "monitor" && hints.monitorTypeSurfaces === "exclude") {
        return Promise.reject(
          new TypeError(
            'displaySurface "monitor" cannot be combined with monitorTypeSurfaces "exclude"'
          )
        );
      }
      if (this.screenRequest) return this.screenRequest;
      if (isLive(this.screen.capture)) return Promise.resolve("started");
      this.screen.desired = true;
      const request = this.startScreenShare(hints);
      this.screenRequest = request;
      return request.finally(() => {
        if (this.screenRequest === request) this.screenRequest = null;
      });
    }
    async startScreenShare(hints) {
      const getDisplayMedia = this.mediaDevices.getDisplayMedia?.bind(this.mediaDevices);
      if (!getDisplayMedia) {
        this.screen.desired = false;
        throw this.reportScreenError(
          new DOMException("Screen sharing is not supported by this browser", "NotSupportedError")
        );
      }
      this.setScreenHealth({ state: "asking" });
      let stream;
      try {
        stream = await getDisplayMedia(displayMediaOptions(hints));
      } catch (error) {
        this.screen.desired = false;
        const raw = rawError(error);
        const pageBlocked = this.framePolicy ? !this.framePolicy("display-capture") : false;
        const systemDenied = SYSTEM_DENIAL.test(raw.message);
        if (raw.name === "NotAllowedError" && !pageBlocked && !systemDenied) {
          this.setScreenHealth({ state: "off" });
          return "cancelled";
        }
        const problem = pageBlocked ? { code: "blocked", by: "page" } : systemDenied ? { code: "blocked", by: "os" } : raw.name === "OverconstrainedError" || raw.name === "InvalidAccessError" ? (
          // Our size bounds, not a missing device: this browser cannot capture
          // as asked. Safari's InvalidAccessError is a call made outside a
          // user gesture, which it refuses: nothing the person can fix.
          { code: "not-supported" }
        ) : classifyCaptureError(error, "cam", this.captureEnvironment("video", "unknown")).problem;
        this.setScreenHealth({
          state: "failed",
          problem,
          fixes: fixesFor(problem, "screen"),
          error: raw
        });
        throw this.reportScreenError(error);
      }
      let started = false;
      await this.enqueue(async () => {
        const track = stream.getVideoTracks()[0];
        if (!track || !this.screen.desired) {
          for (const other of stream.getTracks()) safeStop2(other);
          if (!track) {
            throw this.reportScreenError(
              new DOMException("Screen capture returned no video track", "NotFoundError")
            );
          }
          return;
        }
        for (const other of stream.getTracks()) if (other !== track) safeStop2(other);
        await this.install(this.screen, track);
        started = true;
        const surface = track.getSettings().displaySurface;
        this.setScreenHealth({
          state: "live",
          surface: surface === "monitor" || surface === "window" || surface === "browser" ? surface : "unknown"
        });
      }).catch((error) => {
        if (this.healthStore.snapshot.screen.state !== "failed")
          this.setScreenHealth({ state: "off" });
        throw error;
      });
      if (!started && this.healthStore.snapshot.screen.state === "asking") {
        this.setScreenHealth({ state: "off" });
      }
      return started ? "started" : "cancelled";
    }
    get isMicEnabled() {
      return this.micEnabled;
    }
    get isCamEnabled() {
      return this.camEnabled && isLive(this.slots.video.capture);
    }
    /**
     * Live capture, not intent. A user who pressed the browser's own "Stop
     * sharing" never touched our API, and a manager that still claimed to be
     * sharing would leave the console's button lit over a dead transceiver.
     */
    get isSharingScreen() {
      return isLive(this.screen.capture);
    }
    /**
     * Constant `true` (SPEC.md decision 4): the transceiver count must not vary
     * with browser support, or the SDP m-line shape changes underneath the voice runtime.
     * `enableScreenShare` throws where it cannot be honoured.
     */
    get supportsScreenShare() {
      return true;
    }
    /** The published clones — what the peer connection carries, never the capture tracks. */
    tracks() {
      const local = {};
      if (this.slots.audio.published) local.audio = asTrack(this.slots.audio.published);
      if (this.slots.video.published) local.video = asTrack(this.slots.video.published);
      if (this.screen.published) local.screenVideo = asTrack(this.screen.published);
      return { local };
    }
    /**
     * @internal
     * The sender settings phase 2b is to apply (SPEC.md decision 8), as data.
     *
     * This phase has no peer connection, so nothing here is applied to an
     * `RTCRtpSender`. Publishing it as a value rather than leaving 2b to
     * re-derive the numbers is what lets 2b assert it applied the manager's
     * intent instead of its own.
     */
    encodingPolicy() {
      return ENCODING_POLICY;
    }
    /**
     * @internal
     * The device id the manager is currently *asking* for, as opposed to the one
     * it got. Not part of the pipecat surface; it exists because "we stopped
     * asking for the mic you unplugged" is a real behaviour with no other
     * observable, on an engine that enumerates only one mic.
     */
    get requestedMicId() {
      return this.slots.audio.deviceId;
    }
    /** @internal The camera twin of `requestedMicId`. */
    get requestedCamId() {
      return this.slots.video.deviceId;
    }
    /** @internal The capture tracks the manager owns, for tests and diagnostics. */
    captureTracks() {
      return {
        audio: this.slots.audio.capture,
        video: this.slots.video.capture,
        screenVideo: this.screen.capture
      };
    }
    // ------------------------------------------------------------------ queue
    /**
     * Decision 2: one queue, every mutation through it. A rejected operation
     * must not poison the tail, so the tail swallows the result and the caller
     * still sees the rejection.
     */
    enqueue(operation) {
      const run = this.queueTail.then(operation, operation);
      this.queueTail = run.then(
        () => void 0,
        () => void 0
      );
      return run;
    }
    // ------------------------------------------------------------ acquisition
    async ensureDesired() {
      const needed = Object.values(this.slots).filter((s) => s.desired && !isLive(s.capture));
      if (needed.length === 0) return;
      try {
        await this.acquire(needed);
      } catch {
      }
    }
    /**
     * Decision 3: ONE `getUserMedia` for every kind being acquired. WebKit stops
     * an earlier track when a second gUM targets the same device group, so two
     * calls is a bug even when it looks like it works.
     */
    async acquire(slots) {
      if (slots.length === 0) return;
      const constraints = { audio: false, video: false };
      for (const slot of slots) {
        constraints[slot.kind] = buildTrackConstraints(
          slot.kind,
          slot.deviceId,
          slot.kind === "audio" ? this.audioConstraints : CAMERA_CONSTRAINTS
        );
      }
      const devices = slots.map((s) => s.kind === "audio" ? "mic" : "cam");
      for (const slot of slots) {
        const health = slot.health;
        slot.silentReopened = health.state === "recovering" && health.cause === "no-signal" ? slot.silentReopened : false;
        if (health.state !== "recovering") slot.recovery = null;
        slot.acquiring = true;
        if (!slot.desired || health.state === "recovering") continue;
        const permission = await this.readPermission(slot.kind);
        this.setCaptureHealth(
          slot,
          permission === "prompt" ? { state: "asking" } : { state: "starting", device: this.deviceOf(slot) }
        );
      }
      let stream;
      try {
        stream = await this.mediaDevices.getUserMedia(constraints);
      } catch (error) {
        for (const slot of slots) slot.acquiring = false;
        if (slots.length > 1 && !isDenial(error)) {
          let failure = null;
          const started = [];
          for (const slot of slots) {
            try {
              await this.acquire([slot]);
              started.push(slot);
            } catch (each) {
              failure ??= each;
            }
          }
          if (started.length === 0) throw failure;
          if (started.length > 1 && started.some((s) => !isLive(s.capture))) {
            await this.acquire(started);
          }
          return;
        }
        for (const slot of slots) await this.failCapture(slot, error);
        throw this.reportError(error, devices);
      }
      const claimed = [];
      try {
        for (const slot of slots) {
          const track = slot.kind === "audio" ? stream.getAudioTracks()[0] : stream.getVideoTracks()[0];
          if (!track) {
            throw new DOMException(`getUserMedia returned no ${slot.kind} track`, "NotFoundError");
          }
          claimed.push(track);
        }
      } catch (error) {
        for (const track of stream.getTracks()) safeStop2(track);
        for (const slot of slots) {
          slot.acquiring = false;
          await this.failCapture(slot, error);
        }
        throw this.reportError(error, devices);
      }
      for (const [index, slot] of slots.entries()) {
        const track = claimed[index];
        try {
          if (track) await this.install(slot, track);
        } finally {
          slot.acquiring = false;
        }
      }
      await this.refreshSelectedDevices(slots);
      for (const slot of slots) this.settleCaptureHealth(slot, true);
      const audio2 = slots.find((slot) => slot.kind === "audio");
      if (audio2) await this.avoidLoopbackOnFirstOpen(audio2);
      if (this.playbackBlocked && slots.some((slot) => slot.kind === "audio")) {
        void this.resumePlayback();
      }
    }
    /** Install a freshly-acquired capture track and publish a clone of it. */
    async install(slot, next) {
      const previousCapture = slot.capture;
      if (previousCapture === next) return;
      next.contentHint = slot.contentHint;
      next.enabled = slot.desired;
      this.attachLifecycle(slot, next);
      slot.capture = next;
      this.clearMutedTimer(slot);
      try {
        await this.republish(slot);
      } catch (error) {
        slot.capture = previousCapture;
        this.stopIntentionally(slot, next);
        throw error;
      }
      if (previousCapture) this.stopIntentionally(slot, previousCapture);
      this.syncLevelMeter(slot);
    }
    /**
     * Decision 1: publish `capture.clone()`. The peer connection gets the clone,
     * the manager keeps the capture track, and a `closePeerConnection()` that
     * stops sender tracks can no longer stop the live mic.
     *
     * Decision 1 is necessary and, on its own, **not sufficient** — see
     * `checkPublishedTracks()`. Publishing a clone saves the microphone; it does
     * not save the call, because one clone is one track object and a reconnect
     * hands it to the new peer connection before stopping it on the old one.
     */
    async republish(slot) {
      const previous = slot.published;
      const capture = slot.capture;
      const next = capture ? capture.clone() : null;
      if (next) {
        next.contentHint = slot.contentHint;
        next.enabled = slot.desired;
      }
      slot.published = next;
      try {
        await this.localTrackChangedHandler?.({
          type: slot.key,
          track: next,
          previousTrack: previous
        });
      } catch (error) {
        slot.published = previous;
        if (next) safeStop2(next);
        throw error;
      }
      if (previous) {
        this.announceStopped(slot, previous);
        safeStop2(previous);
      }
      if (next && next.enabled) {
        this.announceStarted(slot, next);
      }
      this.syncPublishWatchdog();
    }
    // ------------------------------------------------- the published-clone watchdog
    /**
     * **The published clone died but the capture track is alive.** Re-clone and
     * re-publish.
     *
     * This is the second half of decision 1, and it is not optional. Read
     * `SmallWebRTCTransport.attemptReconnection(true)` in order:
     *
     *   1. `startNewPeerConnection()` → `addUserMedia()` reads
     *      `mediaManager.tracks().local` and `replaceTrack`s what it finds onto
     *      the **new** senders. What it finds is the clone.
     *   2. `closePeerConnection(oldPC)` → `sender.track.stop()` on every sender
     *      of the **old** peer connection. Same clone. One track object, two
     *      peer connections, and it is now `ended` on both.
     *
     * The result, measured in chromium on 2026-09-07 through
     * `tests/network.spec.ts`: `connectionState: "connected"`,
     * `iceConnectionState: "connected"`, three m-lines, the capture microphone
     * still `live` — and `packetsSent: 0`, forever. Every number a dashboard
     * would show is green and the call is silent. Publishing a clone saves the
     * *microphone*; only this saves the *call*.
     *
     * Why a poll and not a listener: `MediaStreamTrack.stop()` fires **no**
     * `ended` event — that is the specified behaviour and it is what the rest of
     * this file relies on to tell "we stopped it" from "it died"
     * (`intentionalStops`). So a clone stopped by someone else is a track that
     * became dead with no notification on any engine. There is nothing to listen
     * to. The tick reads three `readyState` properties and does nothing else.
     */
    checkPublishedTracks() {
      if (this.destroyed) return;
      for (const slot of this.allSlots()) {
        const published = slot.published;
        if (!published || published.readyState !== "ended") continue;
        if (!isLive(slot.capture)) continue;
        void this.enqueue(async () => {
          if (slot.published !== published || !isLive(slot.capture)) return;
          await this.republish(slot);
        }).catch(() => void 0);
      }
    }
    /** Run the watchdog exactly while there is something published to watch. */
    syncPublishWatchdog() {
      if (this.publishWatchdogMs <= 0) return;
      const wanted = !this.destroyed && this.allSlots().some((slot) => !!slot.published);
      if (wanted && !this.publishWatchdog) {
        this.publishWatchdog = setInterval(() => this.checkPublishedTracks(), this.publishWatchdogMs);
      } else if (!wanted) {
        this.stopPublishWatchdog();
      }
    }
    stopPublishWatchdog() {
      if (this.publishWatchdog === null) return;
      clearInterval(this.publishWatchdog);
      this.publishWatchdog = null;
    }
    /** Release a slot entirely: unpublish, stop the clone, stop the capture track. */
    async release(slot) {
      const capture = slot.capture;
      const published = slot.published;
      if (!capture && !published) {
        if (slot !== this.screen && slot.health.state !== "off" && slot.health.state !== "failed") {
          this.setCaptureHealth(slot, { state: "off" });
        }
        return;
      }
      slot.capture = null;
      slot.published = null;
      this.clearMutedTimer(slot);
      this.forgetCamServer(slot);
      if (slot === this.screen) {
        this.setScreenHealth({ state: "off", ended: "app" });
      } else {
        this.setCaptureHealth(slot, { state: "off" });
      }
      slot.detach?.();
      slot.detach = null;
      await this.localTrackChangedHandler?.({
        type: slot.key,
        track: null,
        previousTrack: published
      });
      if (published) {
        this.announceStopped(slot, published);
        safeStop2(published);
      }
      if (capture) this.stopIntentionally(slot, capture);
      this.syncPublishWatchdog();
      this.syncLevelMeter(slot);
    }
    setSlotEnabled(slot, enabled) {
      if (slot.capture) slot.capture.enabled = enabled;
      if (slot.published) slot.published.enabled = enabled;
      this.syncLevelMeter(slot);
    }
    // ------------------------------------------------------------- call health
    /**
     * Subscribe to `CallHealth`. The listener is called at once with the current
     * snapshot, then on every change; snapshots are frozen and only issued when
     * something in them changed. Returns the unsubscribe. Works before
     * `initialize()` and before `connect()`: health is about the devices first.
     */
    onCallHealthChanged(listener) {
      return this.healthStore.subscribe(listener);
    }
    /**
     * @internal The current snapshot, for this package's lab. Not public: the
     * owner ruled out a status property — a page subscribes.
     */
    get callHealth() {
      return this.healthStore.snapshot;
    }
    /** @internal The transport's half: the connection's state and grades. */
    _setConnectionHealth(patch) {
      const before = this.uplinkStarved();
      const next = { ...this.healthStore.snapshot.connection, ...patch };
      if (next.state !== "disconnected" || "state" in patch && !("reason" in patch))
        delete next.reason;
      this.healthStore.update({ connection: next });
      if (this.uplinkStarved() !== before) this.evaluateCam();
    }
    uplinkStarved() {
      const uplink = this.healthStore.snapshot.connection.uplink;
      return uplink === "poor" || uplink === "bad";
    }
    /** @internal For the unreachable bound: a permission prompt is open. */
    _captureAsking() {
      const { mic, cam } = this.healthStore.snapshot;
      return mic.state === "asking" || cam.state === "asking";
    }
    /**
     * @internal What the voice runtime hears of the mic (`caller-audio`) or sees of the
     * camera (`caller-video`), or unmeasured when it says nothing.
     */
    _setServerSignal(server, device = "mic") {
      if (device === "cam") {
        const cam = this.slots.video;
        if (!isLive(cam.capture) || !cam.capture.enabled || !cam.desired) server = "unmeasured";
        if (server === this.camServer) return;
        this.camServer = server;
        this.evaluateCam();
        return;
      }
      if (server === this.serverSignal) return;
      this.serverSignal = server;
      if (server === "sound") this.slots.audio.heard = true;
      this.evaluateMic();
      this.evaluateCam();
    }
    serverOf(slot) {
      return slot.kind === "audio" ? this.serverSignal : this.camServer;
    }
    /**
     * The camera was switched off: the voice runtime stops judging it, and judges afresh
     * once it is back on, so its last verdict is no longer this camera's.
     */
    forgetCamServer(slot) {
      if (slot.kind === "video" && slot !== this.screen) this.camServer = "unmeasured";
    }
    setCaptureHealth(slot, health) {
      if (slot === this.screen) return;
      slot.health = health;
      this.healthStore.update(slot.kind === "audio" ? { mic: health } : { cam: health });
    }
    setScreenHealth(health) {
      this.healthStore.update({ screen: health });
    }
    deviceOf(slot, track = slot.capture) {
      let deviceId = "";
      let label = "";
      if (track) {
        try {
          deviceId = track.getSettings().deviceId ?? "";
        } catch {
        }
        label = track.label ?? "";
      }
      const selected = slot.kind === "audio" ? this.selectedMicInfo : this.selectedCamInfo;
      if ("deviceId" in selected) {
        if (!deviceId) deviceId = selected.deviceId;
        if (!label && selected.deviceId === deviceId) label = selected.label;
      }
      return describeDevice(deviceId || slot.deviceId, label, slot.kind === "audio");
    }
    async readPermission(kind) {
      const permissions = this.permissions;
      if (!permissions) return "unknown";
      try {
        const status = await permissions.query({ name: kind === "audio" ? "microphone" : "camera" });
        const reading = asReading(status.state);
        this.permissionReadings[kind] = reading;
        return reading;
      } catch {
        return this.permissionReadings[kind];
      }
    }
    /**
     * Watch both permissions for the rest of the manager's life. A permission
     * granted in the browser's site settings while the slot is failed is a
     * recovery: open the device again without a click.
     */
    watchPermissions() {
      const permissions = this.permissions;
      if (!permissions) return;
      for (const kind of ["audio", "video"]) {
        void permissions.query({ name: kind === "audio" ? "microphone" : "camera" }).then((status) => {
          if (this.destroyed) return;
          this.permissionReadings[kind] = asReading(status.state);
          if (typeof status.addEventListener !== "function") return;
          const onChange = () => this.permissionChanged(kind, asReading(status.state));
          status.addEventListener("change", onChange);
          this.permissionUnwatch.push(() => status.removeEventListener?.("change", onChange));
        }).catch(() => void 0);
      }
    }
    permissionChanged(kind, reading) {
      this.permissionReadings[kind] = reading;
      const slot = this.slots[kind];
      const health = slot.health;
      if (reading !== "granted" || health.state !== "failed" || !slot.desired) return;
      if (health.problem.code !== "blocked" && health.problem.code !== "prompt-dismissed") return;
      const device = this.deviceOf(slot);
      slot.recovery = { from: null, cause: "permission-granted" };
      this.setCaptureHealth(slot, { state: "recovering", device, cause: "permission-granted" });
      void this.enqueue(async () => {
        if (!slot.desired || this.destroyed) return;
        try {
          await this.acquire([slot]);
        } catch {
        }
      });
    }
    captureEnvironment(kind, permission) {
      return {
        permission,
        framePolicyBlocked: this.framePolicy ? !this.framePolicy(kind === "audio" ? "microphone" : "camera") : false,
        inAppBrowser: isInAppBrowser(this.userAgent)
      };
    }
    async failCapture(slot, error) {
      if (!this.supported) {
        const problem = { code: "not-supported" };
        this.setCaptureHealth(slot, {
          state: "failed",
          device: null,
          problem,
          fixes: fixesFor(problem, slot.kind === "audio" ? "mic" : "cam"),
          error: rawError(error)
        });
        return;
      }
      const permission = await this.readPermission(slot.kind);
      const classified = classifyCaptureError(
        error,
        slot.kind === "audio" ? "mic" : "cam",
        this.captureEnvironment(slot.kind, permission)
      );
      slot.recovery = null;
      this.setCaptureHealth(slot, {
        state: "failed",
        device: slot.deviceId === "default" ? null : this.deviceOf(slot, null),
        problem: classified.problem,
        fixes: classified.fixes,
        error: classified.error
      });
    }
    /**
     * Bring a slot's health in line with its capture. `fresh` is a capture that
     * just opened: its signal history starts over, and its first reading decides
     * between live and the silent-device rules.
     */
    settleCaptureHealth(slot, fresh = false) {
      if (slot === this.screen) return;
      const capture = slot.capture;
      if (!isLive(capture)) {
        if (!slot.desired && slot.health.state !== "failed")
          this.setCaptureHealth(slot, { state: "off" });
        return;
      }
      if (!capture.enabled || !slot.desired) {
        this.forgetCamServer(slot);
        this.setCaptureHealth(slot, { state: "muted", device: this.deviceOf(slot) });
        return;
      }
      if (fresh) {
        slot.quietSince = null;
        slot.local = "unmeasured";
        slot.heard = false;
        slot.soundRun = null;
        slot.openedAt = Date.now();
        slot.recovered = null;
      }
      if (slot.kind === "video") {
        this.evaluateCam();
        return;
      }
      if (fresh && slot.health.state !== "recovering") {
        this.setCaptureHealth(slot, { state: "starting", device: this.deviceOf(slot) });
      }
      this.evaluateMic();
    }
    /** Unmute: the same capture comes back, and the silence clock restarts. */
    resumeCaptureHealth(slot) {
      slot.quietSince = null;
      if (slot.health.state === "muted") {
        this.setCaptureHealth(slot, {
          state: "live",
          device: slot.health.device,
          signal: { local: slot.local, server: this.serverOf(slot) }
        });
      }
      this.settleCaptureHealth(slot);
    }
    observeMicPeak(peak, precise) {
      const slot = this.slots.audio;
      const capture = slot.capture;
      if (!isLive(capture) || !capture.enabled) return;
      if (peak > SILENT_PEAK) {
        const now = Date.now();
        slot.local = "sound";
        slot.quietSince = null;
        const run = slot.soundRun;
        slot.soundRun = run && now - run.last <= this.timings.heardGapMs ? { from: run.from, last: now } : { from: now, last: now };
        if (now - slot.soundRun.from >= this.timings.heardAfterMs) {
          slot.heard = true;
          slot.interruptions = 0;
        }
      } else if (precise) {
        slot.quietSince ??= Date.now();
      } else {
        return;
      }
      this.evaluateMic();
    }
    /** The mic's signal rules; see `HealthTimings`. Idempotent: call it whenever an input changed. */
    evaluateMic() {
      const slot = this.slots.audio;
      const capture = slot.capture;
      const health = slot.health;
      if (!isLive(capture) || !capture.enabled || !slot.desired || slot.acquiring) return;
      if (health.state === "recovering" && health.cause !== "no-signal" && !slot.heard) {
        if (!this.levelMeter.measuring) this.goLive(slot);
        else this.judgeSilence(slot);
        return;
      }
      if (health.state === "failed" && health.problem.code !== "no-signal") return;
      const measuring = this.levelMeter.measuring;
      if (!measuring) {
        slot.local = "unmeasured";
        slot.quietSince = null;
      }
      this.judgeSilence(slot);
    }
    judgeSilence(slot) {
      if (this.deviceOf(slot).traits.includes("virtual")) {
        this.goLive(slot);
        return;
      }
      const now = Date.now();
      const quietFor = slot.quietSince === null ? 0 : now - slot.quietSince;
      const sinceOpen = now - slot.openedAt;
      const serverSilent = slot.local === "unmeasured" && this.serverSignal === "silent" && sinceOpen >= this.timings.silentAtJoinMs;
      if (!slot.heard) {
        if (slot.quietSince !== null && quietFor >= this.timings.silentAtJoinMs || serverSilent) {
          if (slot.quietSince !== null) slot.local = "silent";
          this.silentAtJoin(slot);
          return;
        }
        if (slot.health.state === "failed" && slot.local !== "unmeasured") return;
        if (slot.health.state === "failed" && this.serverSignal !== "sound") return;
        if (slot.health.state === "starting" || slot.health.state === "recovering") {
          if (this.levelMeter.measuring) {
            this.armSilenceCheck(slot, this.timings.silentAtJoinMs - quietFor);
            return;
          }
        }
        this.goLive(slot);
        return;
      }
      if (slot.quietSince !== null && quietFor >= this.timings.degradedAfterMs || serverSilent) {
        if (slot.quietSince !== null) slot.local = "silent";
        const problem = { code: "no-signal" };
        this.setCaptureHealth(slot, {
          state: "degraded",
          device: this.deviceOf(slot),
          signal: { local: slot.local, server: this.serverSignal },
          problem,
          fixes: fixesFor(problem, "mic")
        });
        return;
      }
      this.goLive(slot);
    }
    /** Re-judge when a silence window would close, in case no tick lands then. */
    armSilenceCheck(slot, inMs) {
      if (slot.quietSince === null || this.silenceTimer) return;
      this.silenceTimer = setTimeout(
        () => {
          this.silenceTimer = null;
          this.evaluateMic();
        },
        Math.max(0, inMs) + 1
      );
    }
    /** A device that opened and has never made a sound: reopen it once, then say so. */
    silentAtJoin(slot) {
      const device = this.deviceOf(slot);
      if (!slot.silentReopened) {
        slot.silentReopened = true;
        slot.recovery = { from: device, cause: "no-signal" };
        this.setCaptureHealth(slot, { state: "recovering", device, cause: "no-signal" });
        void this.enqueue(async () => {
          if (!slot.desired || this.destroyed) return;
          try {
            await this.acquire([slot]);
          } catch {
          }
        });
        return;
      }
      if (slot.health.state === "failed") return;
      const problem = { code: "no-signal" };
      this.setCaptureHealth(slot, {
        state: "failed",
        device,
        problem,
        fixes: fixesFor(problem, slot.kind === "audio" ? "mic" : "cam")
      });
    }
    goLive(slot) {
      if (slot.recovery && slot.health.state === "recovering") {
        slot.recovered = slot.recovery;
        slot.recovery = null;
      }
      const health = {
        state: "live",
        device: this.deviceOf(slot),
        signal: {
          local: slot.local,
          server: this.serverOf(slot)
        }
      };
      if (slot.recovered) health.recovered = slot.recovered;
      this.setCaptureHealth(slot, health);
    }
    /**
     * The camera's rules. The page does not look at its own picture: the voice runtime
     * decodes what reaches it and says (`caller-video`), and until it has, the
     * camera is live and unmeasured.
     *
     * - Black from the start is a failure: a closed shutter, a covered lens, a
     *   virtual camera whose app is not running (its fixes say so). Black after
     *   a picture is degraded. A camera another app holds never gets here: it
     *   fails to open (`already-in-use`).
     * - No frames reaching the voice runtime is degraded, but only while the voice runtime still receives
     *   the mic and the uplink grades better than poor: a congested uplink drops
     *   video before audio, and with neither the network dropped. The connection
     *   says so in both cases.
     */
    evaluateCam() {
      const slot = this.slots.video;
      const capture = slot.capture;
      if (!isLive(capture) || !capture.enabled || !slot.desired || slot.acquiring) return;
      const server = this.camServer;
      if (server === "sound") slot.heard = true;
      const problem = { code: "no-signal" };
      if (server === "silent" && !slot.heard) {
        if (slot.health.state !== "failed") {
          this.setCaptureHealth(slot, {
            state: "failed",
            device: this.deviceOf(slot),
            problem,
            fixes: fixesFor(problem, "cam", this.deviceOf(slot).traits)
          });
        }
        return;
      }
      if (server === "silent") {
        this.setCaptureHealth(slot, {
          state: "degraded",
          device: this.deviceOf(slot),
          signal: { local: slot.local, server },
          problem,
          fixes: fixesFor(problem, "cam", this.deviceOf(slot).traits)
        });
        return;
      }
      if (server === "none" && this.serverSignal !== "none" && !this.uplinkStarved()) {
        this.setCaptureHealth(slot, {
          state: "degraded",
          device: this.deviceOf(slot),
          signal: { local: slot.local, server },
          problem,
          fixes: ["choose-another-device"]
        });
        return;
      }
      this.goLive(slot);
    }
    /**
     * The first time the mic opens on the system default, a default that is a
     * loopback (Stereo Mix, a virtual cable) captures the speakers, not the
     * person: move to the communications device, or the first real mic, once.
     * An explicit choice is never second-guessed.
     */
    async avoidLoopbackOnFirstOpen(slot) {
      if (slot.loopbackChecked) return;
      slot.loopbackChecked = true;
      if (slot.deviceId !== "default" || !isLive(slot.capture)) return;
      if (!this.deviceOf(slot).traits.includes("loopback")) return;
      const inputs = await this.devicesOfKind("audioinput").catch(() => []);
      const real = inputs.filter(
        (d) => d.deviceId && d.deviceId !== "default" && !traitsOf(d.label).includes("loopback")
      );
      const communications = inputs.find(
        (d) => d.deviceId === "communications" && !traitsOf(d.label).includes("loopback")
      );
      const pick = communications ?? real.find((d) => d.deviceId !== "communications");
      if (!pick || this.destroyed || !slot.desired) return;
      slot.deviceId = pick.deviceId;
      try {
        await this.acquire([slot]);
      } catch {
      }
    }
    refreshSpeaker() {
      const info = this.selectedSpeakerInfo;
      const device = "deviceId" in info ? describeDevice(info.deviceId, info.label) : null;
      let health;
      if (this.blockedElements.size > 0) {
        health = { state: "blocked" };
      } else if (this.outputElements.size === 0) {
        health = { state: "idle", device };
      } else if (Date.now() < this.speakerStalledUntil) {
        health = { state: "recovering", device, cause: "stalled" };
      } else {
        health = { state: "playing", device, signal: "unmeasured" };
        if (this.speakerRecovered) health.recovered = this.speakerRecovered;
      }
      this.healthStore.update({ speaker: health });
    }
    /** The playout guard just restarted a stalled element: show it briefly. */
    speakerStalled() {
      this.speakerStalledUntil = Date.now() + this.timings.speakerRecoveringMs;
      this.refreshSpeaker();
      if (this.speakerTimer) clearTimeout(this.speakerTimer);
      this.speakerTimer = setTimeout(() => {
        this.speakerTimer = null;
        this.refreshSpeaker();
      }, this.timings.speakerRecoveringMs + 1);
    }
    /**
     * Point the level meter at the microphone it should measure: the capture
     * track while it is live and enabled, otherwise nothing. Called after every
     * change to the audio slot, so a device switch moves the meter onto the new
     * track and a mute stops it.
     *
     * A disabled microphone is not measured at all, which is Daily's behaviour
     * too — its observer stops when the track is disabled and emits no final
     * zero. It is also the only honest one: the meter's branch is a clone, which
     * `enabled = false` on the capture track does not silence, and a user who
     * muted must not be listened to by anything.
     */
    syncLevelMeter(slot) {
      if (slot !== this.slots.audio) return;
      const capture = slot.capture;
      this.levelMeter.measure(!this.destroyed && isLive(capture) && capture.enabled ? capture : null);
    }
    async selectInput(slot, deviceId) {
      const previous = slot.deviceId;
      slot.deviceId = deviceId;
      slot.loopbackChecked = true;
      try {
        if (slot.desired || isLive(slot.capture)) {
          await this.acquire([slot]);
        } else {
          await this.refreshSelectedDevices([slot]);
        }
      } catch (error) {
        slot.deviceId = previous;
        throw error;
      }
    }
    // --------------------------------------------------------------- recovery
    attachLifecycle(slot, track) {
      slot.detach?.();
      const onEnded = () => this.handleEnded(slot, track);
      const onMute = () => {
        if (slot.capture !== track) return;
        this.scheduleMutedRecovery(slot, track);
        if (slot.recoverable && slot.desired && this.visibility && this.visibility.visibilityState !== "visible") {
          const device = this.deviceOf(slot);
          slot.recovery = { from: device, cause: "interrupted" };
          this.setCaptureHealth(slot, { state: "recovering", device, cause: "interrupted" });
        }
      };
      const onUnmute = () => {
        if (slot.capture !== track) return;
        this.clearMutedTimer(slot);
        const health = slot.health;
        if (health.state === "failed" && health.problem.code === "interrupted") {
          const device = this.deviceOf(slot);
          slot.interruptions = 0;
          slot.recovery = { from: device, cause: "interrupted" };
          this.setCaptureHealth(slot, { state: "recovering", device, cause: "interrupted" });
          this.settleCaptureHealth(slot, false);
          return;
        }
        if (health.state === "recovering" && health.cause === "interrupted") {
          this.settleCaptureHealth(slot, false);
        }
      };
      track.addEventListener("ended", onEnded);
      track.addEventListener("mute", onMute);
      track.addEventListener("unmute", onUnmute);
      slot.detach = () => {
        track.removeEventListener("ended", onEnded);
        track.removeEventListener("mute", onMute);
        track.removeEventListener("unmute", onUnmute);
      };
    }
    /**
     * An `ended` we did not cause. A stop we initiated is a silent local
     * transition on every engine (proven in tier 2, and mirrored by the fake),
     * so anything that reaches here with the track still installed is the device
     * going away underneath us.
     */
    handleEnded(slot, track) {
      if (slot.intentionalStops.has(track) || slot.capture !== track) return;
      void this.enqueue(async () => {
        if (slot.capture !== track) return;
        const published = slot.published;
        slot.capture = null;
        slot.published = null;
        this.clearMutedTimer(slot);
        this.syncPublishWatchdog();
        this.syncLevelMeter(slot);
        slot.detach?.();
        slot.detach = null;
        await this.localTrackChangedHandler?.({
          type: slot.key,
          track: null,
          previousTrack: published
        });
        if (published) {
          this.announceStopped(slot, published);
          safeStop2(published);
        }
        if (!slot.recoverable) {
          slot.desired = false;
          this.setScreenHealth({ state: "off", ended: "user" });
          return;
        }
        if (!slot.desired || !this.initialized || this.destroyed) {
          this.setCaptureHealth(slot, { state: "off" });
          return;
        }
        if (await this.readPermission(slot.kind) === "denied") {
          const problem = { code: "blocked", by: "user" };
          this.setCaptureHealth(slot, {
            state: "failed",
            device: this.deviceOf(slot),
            problem,
            fixes: fixesFor(problem, slot.kind === "audio" ? "mic" : "cam")
          });
          return;
        }
        const lost = this.deviceOf(slot, track);
        slot.recovery = { from: lost, cause: "device-lost" };
        this.setCaptureHealth(slot, { state: "recovering", device: lost, cause: "device-lost" });
        if (this.fallbackToDefaultDevice && slot.deviceId !== "default") {
          const devices = await this.devicesOfKind(slot.deviceKind).catch(() => []);
          if (!isPlaceholderList(devices) && !devices.some((d) => d.deviceId === slot.deviceId)) {
            slot.deviceId = "default";
          }
        }
        try {
          await this.acquire([slot]);
        } catch {
        }
      });
    }
    scheduleMutedRecovery(slot, track, delay = this.mutedRecoveryMs) {
      this.clearMutedTimer(slot);
      if (!slot.desired || !slot.recoverable) return;
      slot.mutedTimer = setTimeout(
        () => {
          slot.mutedTimer = null;
          void this.enqueue(async () => {
            if (slot.capture !== track || !track.muted || track.readyState !== "live") return;
            if (!slot.desired || this.destroyed) return;
            if (this.visibility && this.visibility.visibilityState !== "visible") return;
            const now = Date.now();
            if (now - slot.interruptedAt >= this.timings.interruptionRunMs) slot.interruptions = 0;
            slot.interruptedAt = now;
            slot.interruptions += 1;
            const device = this.deviceOf(slot);
            if (slot.interruptions > this.timings.interruptedReopens) {
              const problem = { code: "interrupted" };
              this.setCaptureHealth(slot, {
                state: "failed",
                device,
                problem,
                fixes: fixesFor(problem, slot.kind === "audio" ? "mic" : "cam")
              });
              return;
            }
            slot.recovery = { from: device, cause: "interrupted" };
            this.setCaptureHealth(slot, { state: "recovering", device, cause: "interrupted" });
            try {
              await this.acquire([slot]);
            } catch {
            }
          });
        },
        Math.max(0, delay)
      );
    }
    clearMutedTimer(slot) {
      if (slot.mutedTimer) clearTimeout(slot.mutedTimer);
      slot.mutedTimer = null;
    }
    stopIntentionally(slot, track) {
      slot.intentionalStops.add(track);
      safeStop2(track);
    }
    // ---------------------------------------------------------- device change
    /**
     * Decision 5: coalesce. Chrome fires `devicechange` before
     * `enumerateDevices()` settles, and an undebounced handler reads a
     * transiently short list, decides the selected mic is gone, and drops it
     * mid-call.
     */
    scheduleDeviceChange() {
      if (this.deviceChangeTimer) clearTimeout(this.deviceChangeTimer);
      this.deviceChangeTimer = setTimeout(() => {
        this.deviceChangeTimer = null;
        void this.enqueue(() => this.handleDeviceChange());
      }, this.deviceChangeDebounceMs);
    }
    async handleDeviceChange() {
      if (this.destroyed) return;
      const devices = await this.mediaDevices.enumerateDevices().catch(() => []);
      this.emitDeviceLists(devices);
      for (const slot of Object.values(this.slots)) {
        const candidates = devices.filter((d) => d.kind === slot.deviceKind);
        const found = resolveDevice(candidates, slot.deviceId);
        const vanished = slot.deviceId !== "default" && !found && !isPlaceholderList(candidates);
        if (vanished && this.fallbackToDefaultDevice) {
          slot.deviceId = "default";
          if (slot.desired && candidates.length > 0 && !this.destroyed) {
            if (isLive(slot.capture)) {
              const lost = this.deviceOf(slot);
              slot.recovery = { from: lost, cause: "device-lost" };
              this.setCaptureHealth(slot, {
                state: "recovering",
                device: lost,
                cause: "device-lost"
              });
            }
            try {
              await this.acquire([slot]);
            } catch {
            }
          } else {
            this.setSelectedInfo(slot, resolveDevice(candidates, "default"));
          }
        } else {
          this.setSelectedInfo(slot, this.resolveFor(slot, candidates));
        }
      }
      await this.reconcileSpeaker(devices.filter((d) => d.kind === "audiooutput"));
    }
    /**
     * The output side of a `devicechange`, and the mirror of what the loop above
     * does for the two input slots.
     *
     * This used to only refresh the *default* — `if (selectedSpeakerId ===
     * "default")` — which meant an explicitly chosen speaker that was unplugged
     * was never noticed: the bound elements kept a `sinkId` naming a device that
     * no longer existed, `selectedSpeaker` went on reporting it, and no callback
     * fired. Measured 2026-09-07 on the fake platform, then fixed here.
     *
     * `isPlaceholderList` matters as much as it does for inputs: before a
     * permission grant every engine returns entries with empty ids, and reading
     * that as "your headset is gone" would re-route a working call.
     */
    async reconcileSpeaker(candidates) {
      const found = resolveDevice(candidates, this.selectedSpeakerId);
      const vanished = this.selectedSpeakerId !== "default" && !found && !isPlaceholderList(candidates);
      if (vanished && this.fallbackToDefaultDevice) {
        const from = "deviceId" in this.selectedSpeakerInfo ? this.selectedSpeakerInfo : null;
        this.speakerRecovered = {
          from: from ? describeDevice(from.deviceId, from.label) : null,
          cause: "device-lost"
        };
        this.selectedSpeakerId = "default";
        try {
          await this.applySinkToAll("default");
        } catch {
        }
        this.announceSpeaker(
          resolveDevice(candidates, "default") ?? syntheticDevice("audiooutput", "default")
        );
        return;
      }
      if (found) this.announceSpeaker(found);
    }
    announceSpeaker(device) {
      if (sameDevice(this.selectedSpeakerInfo, device)) {
        this.refreshSpeaker();
        return;
      }
      this.selectedSpeakerInfo = device;
      this.refreshSpeaker();
      this.callbacks.onSpeakerUpdated?.(device);
    }
    async publishDeviceLists() {
      const devices = await this.mediaDevices.enumerateDevices().catch(() => []);
      this.emitDeviceLists(devices);
      for (const slot of Object.values(this.slots)) {
        this.setSelectedInfo(
          slot,
          this.resolveFor(
            slot,
            devices.filter((d) => d.kind === slot.deviceKind)
          )
        );
      }
      const speaker = resolveDevice(
        devices.filter((d) => d.kind === "audiooutput"),
        this.selectedSpeakerId
      );
      if (speaker) this.selectedSpeakerInfo = speaker;
    }
    emitDeviceLists(devices) {
      this.callbacks.onAvailableMicsUpdated?.(devices.filter((d) => d.kind === "audioinput"));
      this.callbacks.onAvailableCamsUpdated?.(devices.filter((d) => d.kind === "videoinput"));
      this.callbacks.onAvailableSpeakersUpdated?.(devices.filter((d) => d.kind === "audiooutput"));
    }
    async refreshSelectedDevices(slots) {
      const devices = await this.mediaDevices.enumerateDevices().catch(() => []);
      for (const slot of slots) {
        this.setSelectedInfo(
          slot,
          this.resolveFor(
            slot,
            devices.filter((d) => d.kind === slot.deviceKind)
          )
        );
      }
    }
    /**
     * What the manager believes is selected. The live track's own
     * `getSettings().deviceId` wins when it resolves — it is the browser's
     * answer, not ours — then the requested id, then a synthetic record so a
     * caller reading `selectedMic` after a successful switch is never handed
     * `{}`. Labels are never used to identify a device: they are empty before a
     * permission grant on every engine.
     */
    resolveFor(slot, candidates) {
      const settingsId = slot.capture ? slot.capture.getSettings().deviceId : void 0;
      const resolved = (settingsId ? resolveDevice(candidates, settingsId) : void 0) ?? resolveDevice(candidates, slot.deviceId);
      if (resolved) return resolved;
      const id = settingsId || slot.deviceId;
      if (!slot.capture && slot.deviceId === "default") return void 0;
      return syntheticDevice(slot.deviceKind, id);
    }
    setSelectedInfo(slot, device) {
      if (!device) return;
      if (slot.key === "screenVideo") return;
      const isMic = slot.key === "audio";
      const current = isMic ? this.selectedMicInfo : this.selectedCamInfo;
      const changed = !sameDevice(current, device);
      if (isMic) this.selectedMicInfo = device;
      else this.selectedCamInfo = device;
      if (!changed) return;
      if (isMic) this.callbacks.onMicUpdated?.(device);
      else this.callbacks.onCamUpdated?.(device);
    }
    async devicesOfKind(kind) {
      const devices = await this.mediaDevices.enumerateDevices();
      return devices.filter((d) => d.kind === kind);
    }
    // ---------------------------------------------------------------- speaker
    async applySinkToAll(sinkId) {
      const elements = [...this.outputElements];
      const results = await Promise.allSettled(
        elements.map((element) => this.applySink(element, sinkId))
      );
      await Promise.all(elements.map((element) => this.ensurePlaying(element)));
      const failure = results.find((r) => r.status === "rejected");
      if (failure) throw this.reportError(failure.reason, ["speaker"]);
    }
    async applySink(element, sinkId) {
      if (typeof element.setSinkId !== "function") return;
      try {
        await element.setSinkId(sinkId);
      } catch (error) {
        if (sinkId !== "default") throw error;
        await element.setSinkId("");
      }
    }
    // ----------------------------------------------------------------- errors
    reportError(error, devices) {
      const normalized = normalizeDeviceError(error, devices);
      this.callbacks.onDeviceError?.(normalized);
      return normalized;
    }
    /**
     * A screen-share failure is reported on *both* lanes, deliberately.
     * `onScreenShareError` is the callback pipecat gives a screen share, and it
     * takes a string; `onDeviceError` is where a typed `DeviceErrorType` lives,
     * and an app that maps `permissions` to "you dismissed the prompt" should get
     * the same answer whether the user denied a camera or a display.
     * `devices: ["cam"]` is the closest true thing pipecat's `DeviceArray` can
     * say about a display — it has no member for one.
     */
    reportScreenError(error) {
      const normalized = normalizeDeviceError(error, ["cam"]);
      this.callbacks.onScreenShareError?.(normalized.message);
      this.callbacks.onDeviceError?.(normalized);
      return normalized;
    }
    /**
     * Screen tracks are announced on the screen callbacks, device tracks on the
     * track callbacks. An app listening to `onTrackStarted` to show a camera
     * preview must not be handed a display capture to render as the user's face.
     */
    announceStarted(slot, track) {
      if (slot.key === "screenVideo") {
        this.callbacks.onScreenTrackStarted?.(asTrack(track), LOCAL_PARTICIPANT);
      } else {
        this.callbacks.onTrackStarted?.(asTrack(track), LOCAL_PARTICIPANT);
      }
    }
    announceStopped(slot, track) {
      if (slot.key === "screenVideo") {
        this.callbacks.onScreenTrackStopped?.(asTrack(track), LOCAL_PARTICIPANT);
      } else {
        this.callbacks.onTrackStopped?.(asTrack(track), LOCAL_PARTICIPANT);
      }
    }
  };
  function asReading(state) {
    return state === "granted" || state === "denied" || state === "prompt" ? state : "unknown";
  }
  function isDenial(error) {
    const name = rawError(error).name;
    return name === "NotAllowedError" || name === "PermissionDeniedError" || name === "SecurityError";
  }
  function displayMediaOptions(hints) {
    const video = { ...SCREEN_CONSTRAINTS };
    const options = { video, audio: false };
    if (!hints) return options;
    if (hints.displaySurface) video.displaySurface = hints.displaySurface;
    if (hints.selfBrowserSurface) options.selfBrowserSurface = hints.selfBrowserSurface;
    if (hints.surfaceSwitching) options.surfaceSwitching = hints.surfaceSwitching;
    if (hints.monitorTypeSurfaces) options.monitorTypeSurfaces = hints.monitorTypeSurfaces;
    return options;
  }
  function unsupportedMediaDevices() {
    const unsupported = () => new TypeError("navigator.mediaDevices is unavailable. Capture needs a secure browser context.");
    return {
      enumerateDevices: () => Promise.resolve([]),
      getUserMedia: () => Promise.reject(unsupported())
    };
  }
  function newSlot(key, kind, deviceKind, recoverable, desired) {
    return {
      key,
      kind,
      deviceKind,
      contentHint: ENCODING_POLICY[key].contentHint,
      recoverable,
      capture: null,
      published: null,
      deviceId: "default",
      desired,
      mutedTimer: null,
      intentionalStops: /* @__PURE__ */ new WeakSet(),
      detach: null,
      health: { state: "off" },
      quietSince: null,
      local: "unmeasured",
      heard: false,
      soundRun: null,
      silentReopened: false,
      interruptions: 0,
      interruptedAt: 0,
      loopbackChecked: false,
      recovery: null,
      recovered: null,
      openedAt: 0,
      acquiring: false
    };
  }
  function buildTrackConstraints(kind, deviceId, extra) {
    const constraints = { ...extra };
    constraints.deviceId = deviceId && deviceId !== "default" ? { exact: deviceId } : "default";
    if (kind === "audio") {
      constraints.echoCancellation ??= true;
      constraints.noiseSuppression ??= true;
      constraints.autoGainControl ??= true;
    }
    return constraints;
  }
  function isPlaceholderList(devices) {
    return devices.length > 0 && devices.every((d) => d.deviceId === "");
  }
  function sameDevice(a, b) {
    return "deviceId" in a && a.deviceId === b.deviceId && a.label === b.label;
  }
  function safeStop2(track) {
    try {
      track.stop();
    } catch {
    }
  }
  function asTrack(track) {
    return track;
  }
  function normalizeDeviceError(error, devices) {
    if (error instanceof $db6391dc7d757577$export$64c9f614187c1e59) return error;
    const source = error instanceof Error ? error : new Error(String(error));
    let type;
    switch (source.name) {
      case "NotAllowedError":
      case "SecurityError":
        type = "permissions";
        break;
      case "NotFoundError":
      case "DevicesNotFoundError":
        type = "not-found";
        break;
      case "NotReadableError":
      case "TrackStartError":
        type = "in-use";
        break;
      case "OverconstrainedError":
      case "ConstraintNotSatisfiedError":
        type = "constraints";
        break;
      case "TypeError":
        type = "undefined-mediadevices";
        break;
      default:
        type = "unknown";
    }
    const details = { sourceError: source };
    const constraint = error?.constraint;
    if (typeof constraint === "string") details.constraint = constraint;
    return new $db6391dc7d757577$export$64c9f614187c1e59(devices, type, source.message, details);
  }
  function firstInstall(transport, key) {
    const mark = /* @__PURE__ */ Symbol.for(`@voqalize/client-transport:${key}`);
    const marked = transport;
    if (marked[mark]) return false;
    Object.defineProperty(transport, mark, { value: true });
    return true;
  }
  var DISCONNECTED_GRACE_MS = 1500;
  function reconnectOnNetworkChange(transport, network = browserNetworkWatch()) {
    if (!firstInstall(transport, "reconnect")) return;
    const t = transport;
    keepNewerIncomingTracks(t);
    reconnectSooner(t, network);
  }
  function keepNewerIncomingTracks(t) {
    const tracks = t._incomingTracks;
    if (!(tracks instanceof Map)) {
      $e0900798b6cc045b$export$af88d00dbe7f521.debug("[voqalize] no _incomingTracks on this transport; reconnect track fix is off");
      return;
    }
    const remove = tracks.delete.bind(tracks);
    tracks.delete = (lane) => {
      if (tracks.get(lane)?.track?.readyState === "live") {
        $e0900798b6cc045b$export$af88d00dbe7f521.debug(`[voqalize] kept the newer ${lane} track an old one's end would have dropped`);
        return false;
      }
      return remove(lane);
    };
  }
  function ownMethod(object, name) {
    for (let o = object; o; o = Object.getPrototypeOf(o)) {
      const found = Object.getOwnPropertyDescriptor(o, name);
      if (found) return typeof found.value === "function" ? found.value : void 0;
    }
    return void 0;
  }
  function reconnectSooner(t, network) {
    const stock = ownMethod(t, "handleICEConnectionStateChange");
    if (typeof stock !== "function" || typeof t.attemptReconnection !== "function") {
      $e0900798b6cc045b$export$af88d00dbe7f521.debug("[voqalize] no ICE handler on this transport; faster reconnect is off");
      return;
    }
    const offline = () => network?.offline() ?? false;
    const rebuild = (target, why) => {
      $e0900798b6cc045b$export$af88d00dbe7f521.debug(`[voqalize] ${why}; rebuilding the peer connection`);
      void target.attemptReconnection?.(true);
    };
    let timer;
    t.handleICEConnectionStateChange = function() {
      const pc = this.pc;
      if (!pc || pc.iceConnectionState !== "disconnected") {
        stock.call(this);
        return;
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (this.pc !== pc || pc.iceConnectionState !== "disconnected" || offline()) return;
        rebuild(this, `ICE still disconnected after ${DISCONNECTED_GRACE_MS} ms`);
      }, DISCONNECTED_GRACE_MS);
    };
    if (!network) return;
    const ref = new WeakRef(t);
    const unsubscribe = network.subscribe(() => {
      const live = ref.deref();
      if (!live) {
        unsubscribe();
        return;
      }
      const pc = live.pc;
      const state = pc?.iceConnectionState;
      if (state !== "connected" && state !== "completed" && state !== "disconnected" && state !== "failed")
        return;
      if (offline()) return;
      rebuild(live, "the device moved networks");
    });
  }
  function browserNetworkWatch() {
    if (typeof window === "undefined" || typeof navigator === "undefined") return null;
    const connection = navigator.connection;
    return {
      offline: () => navigator.onLine === false,
      subscribe(onMoved) {
        let type = connection?.type;
        const onConnectionChange = () => {
          const next = connection?.type;
          const moved = type !== void 0 && next !== void 0 && next !== type;
          type = next;
          if (moved && next !== "none") onMoved();
        };
        connection?.addEventListener("change", onConnectionChange);
        window.addEventListener("online", onMoved);
        return () => {
          connection?.removeEventListener("change", onConnectionChange);
          window.removeEventListener("online", onMoved);
        };
      }
    };
  }
  var UNREACHABLE_MS = 3e4;
  var DOWNLINK_SAMPLE_MS = 2e3;
  function trackConnectionHealth(transport, sink, options = {}) {
    if (!firstInstall(transport, "connection-health")) return;
    new ConnectionWatch(transport, sink, options);
  }
  function refused(error) {
    const status = error?.status;
    return typeof status === "number" && status >= 400 && status < 500;
  }
  var LIBRARY_LABEL = "voqalize";
  var ConnectionWatch = class {
    constructor(t, sink, options) {
      this.t = t;
      this.sink = sink;
      this.unreachableMs = options.unreachableMs ?? UNREACHABLE_MS;
      this.sampleMs = options.downlinkSampleMs ?? DOWNLINK_SAMPLE_MS;
      this.watchState();
      this.watchMessages();
      this.watchIce();
      this.watchRebuilds();
    }
    t;
    sink;
    unreachableMs;
    sampleMs;
    /** Whether the current attempt has had a media path. */
    pathUp = false;
    reconnecting = false;
    /** The call is over for a reason pipecat cannot see; cleared on the next connect. */
    over = null;
    attempted = false;
    unreachableTimer;
    statsTimer;
    uplink = "unknown";
    downlink = new DownlinkGrader();
    // -- pipecat's state ----------------------------------------------------------
    watchState() {
      const accessor = ownAccessor(this.t, "state");
      if (!accessor?.get || !accessor.set) {
        $e0900798b6cc045b$export$af88d00dbe7f521.debug("[voqalize] no state accessor on this transport; connection health is off");
        return;
      }
      const { get, set } = accessor;
      const onState = (state) => this.onState(state);
      Object.defineProperty(this.t, "state", {
        configurable: true,
        enumerable: accessor.enumerable ?? false,
        get() {
          return get.call(this);
        },
        set(state) {
          const before = get.call(this);
          set.call(this, state);
          if (before !== state) onState(state);
        }
      });
    }
    onState(state) {
      switch (state) {
        case "connecting":
          this.over = null;
          this.attempted = true;
          this.pathUp = false;
          this.reconnecting = false;
          this.uplink = "unknown";
          this.downlink.reset();
          this.armUnreachable();
          this.publish();
          return;
        case "ready":
          this.pathUp = true;
          this.reconnecting = false;
          this.disarmUnreachable();
          this.startStats();
          this.publish();
          return;
        case "error":
        case "disconnected":
          if (!this.attempted) return;
          if (state === "error" && !this.over) {
            if (refused(this.t._lastNegotiationError)) this.over = "refused";
            else if (!this.pathUp || this.reconnecting) this.over = "unreachable";
          }
          this.end();
          return;
        default:
          return;
      }
    }
    // -- ICE and rebuilds -----------------------------------------------------------
    watchIce() {
      const stock = ownMethod2(
        this.t,
        "handleICEConnectionStateChange"
      );
      if (typeof stock !== "function") {
        $e0900798b6cc045b$export$af88d00dbe7f521.debug("[voqalize] no ICE handler on this transport; reconnecting is not reported");
        return;
      }
      const neverUp = () => !this.pathUp && this.attempted && !this.over;
      const giveUp = (why) => this.giveUp(why);
      const onIce = (ice) => this.onIce(ice);
      this.t.handleICEConnectionStateChange = function() {
        const ice = this.pc?.iceConnectionState;
        if (ice === "failed" && neverUp()) {
          giveUp("ICE failed before the call was up");
          return;
        }
        stock.call(this);
        onIce(ice);
      };
    }
    onIce(ice) {
      if (this.over || !this.attempted) return;
      if (ice === "connected" || ice === "completed") {
        this.pathUp = true;
        this.disarmUnreachable();
        if (this.reconnecting) {
          this.reconnecting = false;
          this.publish();
        }
        return;
      }
      if ((ice === "disconnected" || ice === "failed") && this.t.state === "ready") this.lostPath();
    }
    watchRebuilds() {
      const stock = ownMethod2(
        this.t,
        "attemptReconnection"
      );
      if (typeof stock !== "function") return;
      const rebuilding = () => {
        if (!this.over) this.lostPath();
      };
      this.t.attemptReconnection = function(recreate) {
        if (recreate && this.state === "ready") rebuilding();
        return stock.call(this, recreate);
      };
    }
    lostPath() {
      if (this.reconnecting) return;
      this.reconnecting = true;
      this.armUnreachable();
      this.publish();
    }
    armUnreachable() {
      this.disarmUnreachable();
      this.unreachableTimer = setTimeout(() => {
        if (this.sink._captureAsking?.()) this.armUnreachable();
        else this.giveUp(`no media path within ${this.unreachableMs} ms`);
      }, this.unreachableMs);
    }
    disarmUnreachable() {
      clearTimeout(this.unreachableTimer);
      this.unreachableTimer = void 0;
    }
    giveUp(why) {
      $e0900798b6cc045b$export$af88d00dbe7f521.debug(`[voqalize] ${why}; the call is unreachable`);
      this.over = "unreachable";
      this.end();
      this.disconnect();
    }
    disconnect() {
      const disconnect = this.t.disconnect;
      if (typeof disconnect !== "function") return;
      disconnect.call(this.t).catch((error) => {
        $e0900798b6cc045b$export$af88d00dbe7f521.debug("[voqalize] disconnect after the call ended failed", error);
      });
    }
    end() {
      this.disarmUnreachable();
      this.stopStats();
      this.reconnecting = false;
      this.uplink = "unknown";
      this.downlink.reset();
      this.sink._setServerSignal("unmeasured");
      this.sink._setServerSignal("unmeasured", "cam");
      this.publish();
    }
    // -- the voice runtime's messages --------------------------------------------------------------
    watchMessages() {
      const stock = ownMethod2(this.t, "handleMessage");
      if (typeof stock !== "function") {
        $e0900798b6cc045b$export$af88d00dbe7f521.debug(
          "[voqalize] no handleMessage on this transport; the voice runtime's call health is off"
        );
        return;
      }
      const consume = (message) => this.consume(message);
      this.t.handleMessage = function(message) {
        if (consume(message)) return;
        stock.call(this, message);
      };
    }
    /** True when the message was ours, which pipecat would drop anyway. */
    consume(message) {
      if (typeof message !== "string" || !message.includes(LIBRARY_LABEL)) return false;
      let parsed;
      try {
        parsed = JSON.parse(message);
      } catch {
        return false;
      }
      if (parsed?.label !== LIBRARY_LABEL) return false;
      const data = parsed.data;
      switch (parsed.type) {
        case "network-quality": {
          if (this.over || this.t.state !== "ready") return true;
          const quality = data?.quality;
          if (quality === "good" || quality === "fair" || quality === "poor" || quality === "bad") {
            this.uplink = quality;
            this.publish();
          }
          return true;
        }
        case "caller-audio": {
          if (this.over || this.t.state !== "ready") return true;
          const audio2 = data?.audio;
          if (audio2 === "ok") this.sink._setServerSignal("sound");
          else if (audio2 === "silent" || audio2 === "none") this.sink._setServerSignal(audio2);
          return true;
        }
        case "caller-video": {
          if (this.over || this.t.state !== "ready") return true;
          const video = data?.video;
          if (video === "ok") this.sink._setServerSignal("sound", "cam");
          else if (video === "black") this.sink._setServerSignal("silent", "cam");
          else if (video === "none") this.sink._setServerSignal("none", "cam");
          return true;
        }
        default:
          return true;
      }
    }
    // -- downlink -----------------------------------------------------------------------
    startStats() {
      if (this.statsTimer !== void 0) return;
      this.statsTimer = setInterval(() => void this.sampleDownlink(), this.sampleMs);
    }
    stopStats() {
      clearInterval(this.statsTimer);
      this.statsTimer = void 0;
    }
    async sampleDownlink() {
      const pc = this.t.pc;
      if (this.t.state !== "ready" && this.t.state !== "connecting") {
        this.stopStats();
        return;
      }
      if (!pc || pc.connectionState === "closed" || typeof pc.getStats !== "function") return;
      let report;
      try {
        report = await pc.getStats();
      } catch {
        return;
      }
      const sample = inboundAudio(report);
      if (sample && this.downlink.push(sample)) this.publish();
    }
    // -- publishing -----------------------------------------------------------------------
    publish() {
      this.sink._setConnectionHealth(this.snapshot());
    }
    snapshot() {
      const state = this.t.state;
      if (this.over || state === "disconnected" || state === "disconnecting" || state === "error") {
        return {
          state: "disconnected",
          reason: this.over ?? "ended",
          uplink: "unknown",
          downlink: "unknown"
        };
      }
      if (state === "ready") {
        if (this.reconnecting)
          return { state: "reconnecting", uplink: "unknown", downlink: "unknown" };
        return { state: "connected", uplink: this.uplink, downlink: this.downlink.grade };
      }
      return { state: "connecting", uplink: "unknown", downlink: "unknown" };
    }
  };
  function inboundAudio(report) {
    let found = null;
    report.forEach((stat) => {
      if (found || stat.type !== "inbound-rtp" || stat.kind !== "audio") return;
      found = {
        packetsReceived: Number(stat.packetsReceived ?? 0),
        packetsLost: Math.max(0, Number(stat.packetsLost ?? 0)),
        concealedSamples: Math.max(
          0,
          Number(stat.concealedSamples ?? 0) - Number(stat.silentConcealedSamples ?? 0)
        ),
        totalSamplesReceived: Number(stat.totalSamplesReceived ?? 0),
        jitter: Number(stat.jitter ?? 0)
      };
    });
    return found;
  }
  var DownlinkGrader = class _DownlinkGrader {
    static WINDOW = 5;
    static RECOVER = 5;
    previous = null;
    window = [];
    /** The last reading with packets, graded once the stream is seen to go on. */
    pending = null;
    current = "unknown";
    better = 0;
    get grade() {
      return this.current;
    }
    reset() {
      this.previous = null;
      this.window = [];
      this.pending = null;
      this.current = "unknown";
      this.better = 0;
    }
    /** Returns true when the grade changed. */
    push(sample) {
      const previous = this.previous;
      this.previous = sample;
      if (!previous || sample.packetsReceived < previous.packetsReceived) return false;
      const received = sample.packetsReceived - previous.packetsReceived;
      if (received === 0) {
        this.pending = null;
        return false;
      }
      const lost = Math.max(0, sample.packetsLost - previous.packetsLost);
      const ready = this.pending;
      this.pending = {
        due: received + lost,
        lost,
        concealed: Math.max(0, sample.concealedSamples - previous.concealedSamples),
        total: Math.max(0, sample.totalSamplesReceived - previous.totalSamplesReceived),
        jitter: sample.jitter
      };
      if (!ready) return false;
      this.window.push(ready);
      if (this.window.length > _DownlinkGrader.WINDOW) this.window.shift();
      return this.settle(gradeWindow(this.window));
    }
    settle(measured) {
      const before = this.current;
      if (this.current === "unknown" || rank(measured) > rank(this.current)) {
        this.current = measured;
        this.better = 0;
      } else if (rank(measured) < rank(this.current)) {
        this.better += 1;
        if (this.better >= _DownlinkGrader.RECOVER) {
          this.current = GRADES[rank(this.current) - 1] ?? measured;
          this.better = 0;
        }
      } else {
        this.better = 0;
      }
      return this.current !== before;
    }
  };
  var GRADES = ["good", "fair", "poor", "bad"];
  function rank(grade) {
    return Math.max(0, GRADES.indexOf(grade));
  }
  function gradeWindow(window2) {
    let due = 0;
    let lost = 0;
    let concealed = 0;
    let total = 0;
    let jitter = 0;
    for (const r of window2) {
      due += r.due;
      lost += r.lost;
      concealed += r.concealed;
      total += r.total;
      jitter = Math.max(jitter, r.jitter);
    }
    const worst = Math.max(due > 0 ? lost / due : 0, total > 0 ? concealed / total : 0);
    if (worst >= 0.1 || jitter >= 0.1) return "bad";
    if (worst >= 0.03 || jitter >= 0.05) return "poor";
    if (worst >= 0.01 || jitter >= 0.03) return "fair";
    return "good";
  }
  function ownAccessor(object, name) {
    for (let o = object; o; o = Object.getPrototypeOf(o)) {
      const found = Object.getOwnPropertyDescriptor(o, name);
      if (found) return found.get || found.set ? found : void 0;
    }
    return void 0;
  }
  function ownMethod2(object, name) {
    for (let o = object; o; o = Object.getPrototypeOf(o)) {
      const found = Object.getOwnPropertyDescriptor(o, name);
      if (found) return typeof found.value === "function" ? found.value : void 0;
    }
    return void 0;
  }
  function createVoqalizeTransport(options = {}) {
    const { mediaManager: mediaManager2, keepAcrossPageLoads = false, ...transportOptions } = options;
    const manager = mediaManager2 ?? new VoqalizeMediaManager();
    const transport = new $f424abce94945317$export$62043589d053a879({
      ...transportOptions,
      // The one cast the missing `MediaManager` export forces. The `satisfies`
      // in front of it is what keeps the cast honest: if our manager ever stops
      // implementing something the transport calls, that is a compile error here
      // rather than a `TypeError` on someone's first connect.
      mediaManager: manager
    });
    attachTrackChangedHandler(transport, manager);
    const hasLiveCall = keepAcrossPageLoads ? keepCallAcrossPageLoads(transport, sessionCallStore()) : () => false;
    return Object.defineProperty(transport, "hasLiveCall", {
      get: hasLiveCall,
      enumerable: true
    });
  }
  function attachTrackChangedHandler(transport, manager) {
    const internals = transport;
    reconnectOnNetworkChange(transport);
    trackConnectionHealth(transport, manager);
    manager.setStatsSource(async () => {
      const pc = internals.pc;
      if (!pc || pc.connectionState === "closed") return null;
      return pc.getStats();
    });
    manager.setLocalTrackChangedHandler(async (event) => {
      if (event.type === "screenAudio") return;
      const pc = internals.pc;
      if (!pc) return;
      if (pc.connectionState === "closed") return;
      const sender = findSender(internals, pc, event);
      if (!sender) return;
      try {
        await sender.replaceTrack(event.track ?? null);
      } catch (error) {
        $e0900798b6cc045b$export$af88d00dbe7f521.debug("[voqalize] replaceTrack failed; the sender is gone or closing", error);
      }
    });
  }
  function findSender(internals, pc, event) {
    const getter = event.type === "audio" ? internals.getAudioTransceiver : event.type === "video" ? internals.getVideoTransceiver : internals.getScreenVideoTransceiver;
    if (typeof getter === "function") {
      try {
        const transceiver = getter.call(internals);
        if (transceiver?.sender) return transceiver.sender;
      } catch {
      }
    }
    const previous = event.previousTrack;
    if (!previous) return null;
    for (const sender of pc.getSenders()) {
      if (sender.track && sender.track.id === previous.id) return sender;
    }
    return null;
  }

  // node_modules/@voqalize/avatar/dist/pin.js
  var RUNTIME_URL = "https://cdn.voqalize.com/runtime/runtime.UAKBZ3SV.js";
  var PROTOCOL = 1;

  // node_modules/@voqalize/avatar/dist/index.js
  var TWIN_HOSTS = {
    "cdn.voqalize.com": "avatar.voqalize.com",
    "avatar.voqalize.com": "cdn.voqalize.com",
    "cdn.dev.voqalize.com": "avatar.dev.voqalize.com",
    "avatar.dev.voqalize.com": "cdn.dev.voqalize.com"
  };
  function aliasOf(url) {
    try {
      const parsed = new URL(url);
      const other = TWIN_HOSTS[parsed.host];
      if (!other)
        return null;
      parsed.host = other;
      return parsed.href;
    } catch {
      return null;
    }
  }
  var importRuntime = (url) => import(
    /* @vite-ignore */
    /* webpackIgnore: true */
    url
  );
  var runtime;
  function load() {
    runtime ??= importRuntime(RUNTIME_URL).catch((error) => {
      const alias = aliasOf(RUNTIME_URL);
      if (!alias)
        throw error;
      return importRuntime(alias).catch(() => {
        throw error;
      });
    }).catch((error) => {
      runtime = void 0;
      throw error;
    });
    return runtime;
  }
  function createAvatar(options) {
    if (!options?.mount)
      throw new TypeError("createAvatar: `mount` is required");
    if (!options.client)
      throw new TypeError("createAvatar: `client` is required");
    if (!options.character)
      throw new TypeError("createAvatar: `character` is required");
    let instance;
    let destroyed = false;
    load().then((rt) => {
      if (destroyed)
        return;
      if (held?.character === options.character)
        held = void 0;
      instance = rt.mount({ ...options, protocol: PROTOCOL });
    }).catch((error) => console.error(`[avatar] could not start the avatar from ${RUNTIME_URL}`, error));
    return {
      destroy() {
        destroyed = true;
        instance?.destroy();
        instance = void 0;
      }
    };
  }
  var held;

  // voice-params.mjs
  function normalizeVoiceParams(params) {
    if (!params) return null;
    const request = params.webrtc_request_params || params.webrtcRequestParams;
    if (!request?.endpoint) throw Error("Voqalize returned incomplete connection details.");
    const ice = params.ice_config || params.iceConfig;
    const iceConfig = ice?.ice_servers ? { ...ice, iceServers: ice.ice_servers } : ice;
    return {
      webrtcRequestParams: { ...request, headers: new Headers(request.headers) },
      ...iceConfig ? { iceConfig } : {}
    };
  }

  // voice-failure.mjs
  async function voiceFailure(error, hasSavedRequest = false) {
    const cause = error?.cause;
    const response = typeof Response !== "undefined" && (error instanceof Response ? error : cause instanceof Response ? cause : null);
    const status = response?.status || error?.status || cause?.status;
    let detail = "";
    if (response) {
      try {
        const body = await response.clone().json();
        detail = typeof body.info === "string" ? body.info : typeof body.error?.message === "string" ? body.error.message : "";
      } catch {
      }
    }
    if (!detail) detail = typeof error?.message === "string" ? error.message : typeof error === "string" ? error : "Voice connection failed.";
    if (status === 410) detail = "The previous session has ended. Start a new voice interview.";
    const failure = Error(detail);
    failure.status = status;
    failure.canResume = Boolean(hasSavedRequest && !(status >= 400 && status < 500));
    return failure;
  }

  // voice-client.js
  var client = null;
  var mediaManager = null;
  var voiceTransport = null;
  var established = false;
  var avatar = null;
  var detachOutput = null;
  var audio = () => document.getElementById("agentAudio");
  var emit = (name, detail) => window.dispatchEvent(new CustomEvent("interviewloop-" + name, { detail }));
  async function playAudio() {
    try {
      await audio().play();
      emit("audio-blocked", false);
    } catch {
      emit("audio-blocked", true);
    }
  }
  function clearMedia() {
    if (avatar) {
      avatar.destroy();
      avatar = null;
    }
    if (detachOutput) {
      detachOutput();
      detachOutput = null;
    }
    const mount = document.getElementById("liveAvatar");
    mount.hidden = true;
    mount.style.visibility = "";
    mount.parentElement.classList.remove("has-live-avatar");
    const el = audio();
    el.pause();
    el.srcObject = null;
    emit("audio-blocked", false);
    emit("speaker-state", "offline");
  }
  window.InterviewLoopVoice = {
    async prepare() {
      if (client) return;
      if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia || typeof RTCPeerConnection !== "function")
        throw Error("This browser cannot access voice. Open InterviewLoop in Chrome or Edge on localhost.");
      window.speechSynthesis?.cancel();
      const manager = new VoqalizeMediaManager();
      const transport = createVoqalizeTransport({ mediaManager: manager, keepAcrossPageLoads: true });
      detachOutput = manager.bindOutputElement(audio());
      const c = new $364c127d152b1085$export$8f7f86a77535f7a3({
        transport,
        enableMic: true,
        enableCam: false,
        callbacks: {
          onTrackStarted(track, participant) {
            if (track.kind !== "audio" || participant?.local) return;
            audio().srcObject = new MediaStream([track]);
            void playAudio();
          },
          onTrackStopped(track, participant) {
            if (track.kind === "audio" && participant && !participant.local) {
              audio().pause();
              audio().srcObject = null;
            }
          },
          onBotStartedSpeaking() {
            emit("speaker-state", "speaking");
          },
          onBotStoppedSpeaking() {
            emit("speaker-state", "listening");
          },
          onUserStartedSpeaking() {
            emit("user-speaking", true);
          },
          onUserStoppedSpeaking() {
            emit("user-speaking", false);
          },
          onUICommand(data) {
            if (data?.command === "show_answer_draft") {
              emit("answer-draft", data.payload.text);
              return;
            }
            if (data?.command !== "show_coach_feedback") return;
            try {
              emit("coach", JSON.parse(data.payload.feedback_json));
            } catch {
            }
          },
          onDisconnected() {
            if (client !== c || !established) return;
            client = null;
            mediaManager = null;
            voiceTransport = null;
            established = false;
            clearMedia();
            void manager.destroy();
            emit("disconnected");
          }
        }
      });
      client = c;
      mediaManager = manager;
      voiceTransport = transport;
      try {
        await c.initDevices();
        if (c.mediaState.mic.state !== "granted") {
          const reason = c.mediaState.mic.reason;
          throw Error("Microphone unavailable" + (reason ? " (" + reason + ")" : "") + ". Check browser microphone permissions and your input device.");
        }
      } catch (err) {
        await this.releasePrepared();
        throw err;
      }
    },
    async releasePrepared() {
      if (established) return;
      const c = client, manager = mediaManager;
      client = null;
      mediaManager = null;
      voiceTransport = null;
      try {
        if (c) await c.disconnect();
      } catch {
      }
      try {
        if (manager) await manager.destroy();
      } catch {
      }
      clearMedia();
    },
    async connect(params, character = "emily") {
      await this.prepare();
      const c = client, transport = voiceTransport;
      if (!params && !transport.hasLiveCall) {
        await this.releasePrepared();
        throw Object.assign(Error("The previous voice session has ended. Start a new interview."), { canResume: false });
      }
      try {
        const p = normalizeVoiceParams(params);
        const mount = document.getElementById("liveAvatar");
        mount.hidden = false;
        mount.style.visibility = "hidden";
        try {
          avatar = createAvatar({ mount, client: c, character });
        } catch {
          clearMedia();
        }
        emit("speaker-state", "listening");
        if (p) await c.connect(p);
        else await c.connect();
        established = true;
        mount.parentElement.classList.add("has-live-avatar");
        mount.style.visibility = "";
      } catch (err) {
        const failure = await voiceFailure(err, transport.hasLiveCall);
        await this.releasePrepared();
        throw failure;
      }
    },
    enableAudio() {
      return playAudio();
    },
    async finishAnswer() {
      if (!client) throw Error("Voice session is disconnected.");
      await client.sendText("[InterviewLoop: finish answer]");
    },
    async disconnect() {
      const c = client, manager = mediaManager;
      client = null;
      mediaManager = null;
      voiceTransport = null;
      established = false;
      try {
        if (c) {
          try {
            c.disconnectBot();
            await new Promise((resolve) => setTimeout(resolve, 250));
          } catch {
          }
          await c.disconnect();
        }
      } finally {
        try {
          if (manager) await manager.destroy();
        } catch {
        }
        clearMedia();
      }
    }
  };
})();
/*! Bundled license information:

bowser/bowser.mjs:
  (*!
   * Bowser - a browser detector
   * https://github.com/lancedikson/bowser
   * MIT License | (c) Dustin Diaz 2012-2015
   * MIT License | (c) Denis Demchenko 2015-2026
   *)
  (*!
  * Bowser - a browser detector
  * https://github.com/bowser-js/bowser
  * MIT License | (c) Dustin Diaz 2012-2015
  * MIT License | (c) Denis Demchenko 2015-2026
  *)
*/

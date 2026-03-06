/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./apps/api-gateway/src/app.controller.ts"
/*!************************************************!*\
  !*** ./apps/api-gateway/src/app.controller.ts ***!
  \************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AppController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const http_clients_consts_1 = __webpack_require__(/*! ./http-clients/http-clients.consts */ "./apps/api-gateway/src/http-clients/http-clients.consts.ts");
const axios_1 = __webpack_require__(/*! @nestjs/axios */ "@nestjs/axios");
const rxjs_1 = __webpack_require__(/*! rxjs */ "rxjs");
let AppController = class AppController {
    usersHttp;
    constructor(usersHttp) {
        this.usersHttp = usersHttp;
    }
    hello(a) {
        return a;
    }
    async proxy(req) {
        const url = req.url.replace("/auth", "");
        console.log(req.method);
        console.log(url);
        try {
            const { data } = await (0, rxjs_1.firstValueFrom)(this.usersHttp.request({
                method: req.method,
                url,
                data: req.body,
            }));
            return data;
        }
        catch (err) {
            const error = err;
            if (error.response) {
                throw new common_1.HttpException(error.response.data, error.response.status);
            }
            if (error.request) {
                throw new common_1.HttpException({ message: "Upstream service unavailable" }, common_1.HttpStatus.BAD_GATEWAY);
            }
            throw new common_1.HttpException({ message: "Proxy error" }, common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
};
exports.AppController = AppController;
__decorate([
    (0, common_1.Get)("/hello"),
    __param(0, (0, common_1.Query)("user")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AppController.prototype, "hello", null);
__decorate([
    (0, common_1.All)("*"),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof Request !== "undefined" && Request) === "function" ? _b : Object]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "proxy", null);
exports.AppController = AppController = __decorate([
    (0, common_1.Controller)("auth"),
    __param(0, (0, common_1.Inject)(http_clients_consts_1.AUTH_HTTP)),
    __metadata("design:paramtypes", [typeof (_a = typeof axios_1.HttpService !== "undefined" && axios_1.HttpService) === "function" ? _a : Object])
], AppController);


/***/ },

/***/ "./apps/api-gateway/src/app.module.ts"
/*!********************************************!*\
  !*** ./apps/api-gateway/src/app.module.ts ***!
  \********************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AppModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const app_controller_1 = __webpack_require__(/*! ./app.controller */ "./apps/api-gateway/src/app.controller.ts");
const app_service_1 = __webpack_require__(/*! ./app.service */ "./apps/api-gateway/src/app.service.ts");
const http_clients_module_1 = __webpack_require__(/*! ./http-clients/http-clients.module */ "./apps/api-gateway/src/http-clients/http-clients.module.ts");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [http_clients_module_1.HttpClientsModule],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);


/***/ },

/***/ "./apps/api-gateway/src/app.service.ts"
/*!*********************************************!*\
  !*** ./apps/api-gateway/src/app.service.ts ***!
  \*********************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AppService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const http_clients_consts_1 = __webpack_require__(/*! ./http-clients/http-clients.consts */ "./apps/api-gateway/src/http-clients/http-clients.consts.ts");
const axios_1 = __webpack_require__(/*! @nestjs/axios */ "@nestjs/axios");
const rxjs_1 = __webpack_require__(/*! rxjs */ "rxjs");
let AppService = class AppService {
    usersHttp;
    constructor(usersHttp) {
        this.usersHttp = usersHttp;
    }
    async register(user) {
        const { data } = await (0, rxjs_1.firstValueFrom)(this.usersHttp.post(`/register`, user));
        return data;
    }
};
exports.AppService = AppService;
exports.AppService = AppService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(http_clients_consts_1.AUTH_HTTP)),
    __metadata("design:paramtypes", [typeof (_a = typeof axios_1.HttpService !== "undefined" && axios_1.HttpService) === "function" ? _a : Object])
], AppService);


/***/ },

/***/ "./apps/api-gateway/src/http-clients/http-clients.consts.ts"
/*!******************************************************************!*\
  !*** ./apps/api-gateway/src/http-clients/http-clients.consts.ts ***!
  \******************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PAYMENTS_HTTP = exports.AUTH_HTTP = void 0;
exports.AUTH_HTTP = "AUTH_HTTP";
exports.PAYMENTS_HTTP = "PAYMENTS_HTTP";


/***/ },

/***/ "./apps/api-gateway/src/http-clients/http-clients.module.ts"
/*!******************************************************************!*\
  !*** ./apps/api-gateway/src/http-clients/http-clients.module.ts ***!
  \******************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.HttpClientsModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const http_clients_provider_1 = __webpack_require__(/*! ./http-clients.provider */ "./apps/api-gateway/src/http-clients/http-clients.provider.ts");
let HttpClientsModule = class HttpClientsModule {
};
exports.HttpClientsModule = HttpClientsModule;
exports.HttpClientsModule = HttpClientsModule = __decorate([
    (0, common_1.Module)({
        providers: [...http_clients_provider_1.httpProviders],
        exports: [...http_clients_provider_1.httpProviders],
    })
], HttpClientsModule);


/***/ },

/***/ "./apps/api-gateway/src/http-clients/http-clients.provider.ts"
/*!********************************************************************!*\
  !*** ./apps/api-gateway/src/http-clients/http-clients.provider.ts ***!
  \********************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.httpProviders = void 0;
const axios_1 = __webpack_require__(/*! @nestjs/axios */ "@nestjs/axios");
const axios_2 = __importDefault(__webpack_require__(/*! axios */ "axios"));
const http_clients_consts_1 = __webpack_require__(/*! ./http-clients.consts */ "./apps/api-gateway/src/http-clients/http-clients.consts.ts");
exports.httpProviders = [
    {
        provide: http_clients_consts_1.AUTH_HTTP,
        useFactory: () => {
            return new axios_1.HttpService(axios_2.default.create({
                baseURL: "http://localhost:3001",
                timeout: 5000,
            }));
        },
    },
    {
        provide: http_clients_consts_1.PAYMENTS_HTTP,
        useFactory: () => {
            return new axios_1.HttpService(axios_2.default.create({
                baseURL: "https://api.payments.com",
                timeout: 8000,
            }));
        },
    },
];


/***/ },

/***/ "@nestjs/axios"
/*!********************************!*\
  !*** external "@nestjs/axios" ***!
  \********************************/
(module) {

module.exports = require("@nestjs/axios");

/***/ },

/***/ "@nestjs/common"
/*!*********************************!*\
  !*** external "@nestjs/common" ***!
  \*********************************/
(module) {

module.exports = require("@nestjs/common");

/***/ },

/***/ "@nestjs/core"
/*!*******************************!*\
  !*** external "@nestjs/core" ***!
  \*******************************/
(module) {

module.exports = require("@nestjs/core");

/***/ },

/***/ "axios"
/*!************************!*\
  !*** external "axios" ***!
  \************************/
(module) {

module.exports = require("axios");

/***/ },

/***/ "rxjs"
/*!***********************!*\
  !*** external "rxjs" ***!
  \***********************/
(module) {

module.exports = require("rxjs");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
var exports = __webpack_exports__;
/*!**************************************!*\
  !*** ./apps/api-gateway/src/main.ts ***!
  \**************************************/

Object.defineProperty(exports, "__esModule", ({ value: true }));
const core_1 = __webpack_require__(/*! @nestjs/core */ "@nestjs/core");
const app_module_1 = __webpack_require__(/*! ./app.module */ "./apps/api-gateway/src/app.module.ts");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

})();

/******/ })()
;
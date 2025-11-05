import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { AuthCallbackModule } from './auth-callback/auth-callback.module';
import { LoginModule } from './login/login.module';
import { LogoutModule } from './logout/logout.module';
import { ExceptionHandlerService } from './exception-handler/exception-handler.service';
import { ConfigService } from './config/config.service';
import { AuthService } from './auth-service/auth.service';
import { authGuard } from './auth-guard/auth.guard';



@NgModule({
  declarations: [

  ],
  imports: [
    CommonModule,
    HttpClientModule,
    AuthCallbackModule, 
    LoginModule,
    LogoutModule
  ],
  providers: [
    AuthService,
    ConfigService,
    ExceptionHandlerService
  ],
  exports: [
 
  ]
})
export class CoreModule { }

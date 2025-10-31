import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {} //Esta clase extiende AuthGuard de Passport para crear un guardia de autenticacion JWT personalizado.

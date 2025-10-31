// auth/jwt.strategy.ts
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) { //Esta linea extiende la clase PassportStrategy para crear una estrategia JWT personalizada.
  constructor() { //El constructor configura la estrategia JWT.
    super({ //El super llama al constructor de la clase base con las opciones necesarias.
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), //Extrae el token JWT del encabezado de autorizacion como un token Bearer.
      ignoreExpiration: false,
      secretOrKey: 'mi_clave_secreta', // debe coincidir con la clave usada en JwtModule
    });
  }

  async validate(payload: any) { //El metodo validate se llama automaticamente cuando un token JWT es verificado con exito.
    return { userId: payload.sub, username: payload.username }; //Devuelve un objeto que contiene la informacion del usuario extraida del payload del token.
  }
}

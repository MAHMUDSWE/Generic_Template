import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private configService: ConfigService) {
        const jwtFromRequest = ExtractJwt.fromAuthHeaderAsBearerToken();
    const ignoreExpiration = false;
    const secretOrKey = configService.get<string>('JWT_SECRET');
    console.log('JWT secret:', secretOrKey); // Debugging line to check the secret
    console.log('JWT from request:', jwtFromRequest); // Debugging line to check the extractor
    console.log('JWT ignore expiration:', ignoreExpiration); // Debugging line to check expiration setting
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get('JWT_SECRET'),
    });
  }

  async validate(payload: any) {
    return { id: payload.sub, email: payload.email, role: payload.role };
  }
}
import { OmitType, PartialType, PickType } from '@nestjs/swagger';
import { CreateUsuarioDto } from './create-usuario.dto';

export class UpdateUsuarioDto extends OmitType(CreateUsuarioDto, ['senha', 'cpf'] as const) {}

export class FindByNameDto extends PickType(UpdateUsuarioDto, ['nome'] as const) {}
import {
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  NotFoundException,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { Body } from '@nestjs/common';

import type { CreateProfileDto, UpdateProfileDto } from './dto/profile.dto';
import { Profile } from './profile.model';
import { ProfilesService } from './profiles.service';

@Controller('profiles')
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}

  @Get()
  findAll(@Query('age') age: number, @Query('location') location: string): Profile[] {
    const ageQuery = age ? Number(age) : undefined;
    const locationQuery = location ? location : undefined;
    return this.profilesService.findAll({ age: ageQuery, location: locationQuery });
  }

  @Get(':id')
  findOne(@Param('id') id: number): Profile {
    return this.profilesService.findOne(Number(id));
  }

  @Post()
  create(@Body() dto: CreateProfileDto): Profile {
    return this.profilesService.create(dto);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() dto: UpdateProfileDto): Profile {
    return this.profilesService.update(Number(id), { ...dto });
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: number): void {
    this.profilesService.remove(Number(id));
  }
}

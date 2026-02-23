import { BadRequestException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';

import { CreateProfileDto, UpdateProfileDto } from './dto/profile.dto';
import { Profile } from './profile.model';

@Injectable()
export class ProfilesService {
  private profiles: Profile[] = [
    { id: 1, name: 'John Doe', email: 'john.doe@example.com', age: 25, location: 'New York' },
    { id: 2, name: 'Jane Doe', email: 'jane.doe@example.com', age: 26, location: 'Los Angeles' },
    { id: 3, name: 'Jim Doe', email: 'jim.doe@example.com', age: 27, location: 'Chicago' },
    { id: 4, name: 'Jill Doe', email: 'jill.doe@example.com', age: 28, location: 'Houston' },
    { id: 5, name: 'Jack Doe', email: 'jack.doe@example.com', age: 29, location: 'Miami' },
    { id: 6, name: 'Jill Doe', email: 'jill.doe@example.com', age: 30, location: 'San Francisco' },
    { id: 7, name: 'Jack Doe', email: 'jack.doe@example.com', age: 31, location: 'Los Angeles' },
    { id: 8, name: 'Jill Doe', email: 'jill.doe@example.com', age: 32, location: 'Chicago' },
    { id: 9, name: 'Jack Doe', email: 'jack.doe@example.com', age: 33, location: 'Houston' },
    { id: 10, name: 'Jill Doe', email: 'jill.doe@example.com', age: 34, location: 'New York' },
  ];

  findAll(query: { age?: number; location?: string }): Profile[] {
    return this.profiles.filter((profile) => {
      if (query.age && profile.age !== query.age) return false;
      if (query.location && profile.location !== query.location) return false;
      return true;
    });
  }

  findOne(id: number): Profile {
    const profile = this.profiles.find((profile) => profile.id === id);
    if (!profile) {
      throw new NotFoundException('Profile not found');
    }
    return profile;
  }

  create(dto: CreateProfileDto): Profile {
    const profile: Profile = {
      id: Math.max(...this.profiles.map((profile) => profile.id)) + 1,
      name: dto.name,
      email: dto.email,
      age: dto.age,
      location: dto.location,
    };
    this.profiles.push(profile);
    return profile;
  }

  update(id: number, dto: UpdateProfileDto): Profile {
    const index = this.profiles.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new NotFoundException('Profile not found');
    }
    if (!dto.name && !dto.email && !dto.age && !dto.location) {
      throw new BadRequestException('At least one field is required');
    }
    this.profiles[index] = { ...this.profiles[index], ...dto };
    return this.profiles[index];
  }

  remove(id: number): void {
    const index = this.profiles.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new NotFoundException('Profile not found');
    }
    this.profiles.splice(index, 1);
  }
}

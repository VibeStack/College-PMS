<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

#[Fillable([
    'emp_id',
    'college_id',
    'name',
    'college_email_id',
    'password',
    'role',
    'designation',
    'status',
])]
#[Hidden(['password', 'remember_token'])]
class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable;

    /**
     * The primary key associated with the table.
     * In Express/Mongoose: this is your custom _id field.
     */
    protected $primaryKey = 'emp_id';

    /**
     * Indicates if the model's ID is auto-incrementing.
     * Since institutional emp_id (e.g. 10423) is explicitly provided, set to false.
     */
    public $incrementing = false;

    /**
     * The data type of the primary key.
     */
    protected $keyType = 'int';

    /**
     * Get the attributes that should be cast.
     * 
     * 'password' => 'hashed' automatically hashes any raw password
     * with Bcrypt before saving it to the database.
     */
    protected function casts(): array
    {
        return [
            'password' => 'hashed',
        ];
    }
}

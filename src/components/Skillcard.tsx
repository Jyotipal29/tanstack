
import { Heart } from 'lucide-react';
import { useState } from 'react'
type SkillProps = {
    name: string;
}

const Skillcard = ({ name }: SkillProps) => {
    const [liked, setLiked] = useState(false)
    const likes = liked ? 1 : 0
    return (
        <div className='featured-card island-shell rise-in rounded-3xl p-5 w-60'>
            <div className='flex items-start justify-between gap-4'>
                <div className='space-y-2'>
                    <p className='island-kicker'>Skill</p>
                    <p className='display-title text-2xl font-bold'>{name}</p>
                    <p className='text-sm text-(--sea-ink-soft)'>{likes} {likes === 1 ? "like" : "likes"} </p>
                </div>
            </div>


            <button onClick={() => setLiked((curr) => !curr)} type="button" className='inline-flex size-11 items-center justify-center rounded-full border border-(--line) bg-(--surface-strong) text-(--sea-ink) shadow-md'>
                <Heart className={liked ? "fill-current text--lagoon-deep" : ""} size={18} />
            </button>
        </div>

    )
}

export default Skillcard
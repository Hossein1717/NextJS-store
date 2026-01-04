'use client';

import { useState } from 'react';
import { Button } from '../ui/button';

function Comment({ comment }: { comment: string }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const isLongComment = comment.length > 130;
    const displayComment =
        isLongComment && !isExpanded ? `${comment.slice(0, 130)}...` : comment;

    return (
        <div>
            <p className="text-sm">{displayComment}</p>
            {isLongComment && (
                <Button
                    variant="link"
                    className="pl-0 text-muted-foreground hover:cursor-pointer"
                    onClick={() => setIsExpanded(!isExpanded)}
                >
                    {isExpanded ? 'show ess' : 'show more'}
                </Button>
            )}
        </div>
    );
}

export default Comment;

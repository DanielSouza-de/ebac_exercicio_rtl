import { FormEvent, useState } from 'react';
import styles from './PostComments.module.css';

import CommentModel from '../../models/CommentModel';

const PostComments = () => {
    const [comments, setComments] = useState<CommentModel[]>([]);
    const [tempComment, setTempComment] = useState('');

    function handleAddComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newComment = new CommentModel(comments.length, tempComment);

    setComments(prev => [...prev, newComment]);
    setTempComment('');
}

    return (
        <div>
            <ul className={styles['post-comments']}>
                {comments.map(({ comment, id }) => (
                    <li className={styles['post-comment']} key={id}>
                        <p className={styles['post-comment-content']}>
                            {comment}
                        </p>
                    </li>
                ))}
            </ul>
            <form onSubmit={handleAddComment} className={styles['post-comments-form']}>
                <textarea data-testid="input-comentario" value={tempComment} onChange={e => setTempComment(e.target.value)} required className={styles['post-comments-form-textarea']} />
                <button data-testid="botao-enviar" type="submit" className={styles['post-comments-form-button']}>
                    Comentar
                </button>
            </form>
        </div>
    );
}

export default PostComments;
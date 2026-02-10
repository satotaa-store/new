const allButtons = document.querySelectorAll('.post-actions button, .create-actions button');

allButtons.forEach((button) => {
  button.addEventListener('click', () => {
    button.classList.add('clicked');
    setTimeout(() => button.classList.remove('clicked'), 200);
  });
});

const posts = document.querySelectorAll('.post');

posts.forEach((post) => {
  const reactToggle = post.querySelector('.react-toggle');
  const commentToggle = post.querySelector('.comment-toggle');
  const reactionPanel = post.querySelector('.reaction-panel');
  const reactionButtons = post.querySelectorAll('.reaction-btn');
  const commentsSection = post.querySelector('.comments-section');
  const commentForm = post.querySelector('.comment-form');
  const commentInput = post.querySelector('.comment-input');
  const commentList = post.querySelector('.comment-list');
  const likesCount = post.querySelector('.likes-count');
  const commentsCount = post.querySelector('.comments-count');

  const baseLikes = Number(post.dataset.likes || '0');
  const baseComments = Number(post.dataset.comments || '0');
  let totalLikes = baseLikes;
  let totalComments = baseComments;
  let currentReaction = null;

  const updateLikesText = () => {
    likesCount.textContent = `${currentReaction || '👍'} ${totalLikes}`;
  };

  const updateCommentsText = () => {
    commentsCount.textContent = `💬 ${totalComments} মন্তব্য`;
  };

  reactToggle.addEventListener('click', () => {
    const isHidden = reactionPanel.hasAttribute('hidden');
    if (isHidden) {
      reactionPanel.removeAttribute('hidden');
    } else {
      reactionPanel.setAttribute('hidden', '');
    }
  });

  reactionButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedReaction = btn.dataset.reaction || '👍';

      if (!currentReaction) {
        totalLikes += 1;
      }

      currentReaction = selectedReaction;
      reactToggle.textContent = `${selectedReaction} রিঅ্যাক্টেড`;
      reactToggle.classList.add('active');
      updateLikesText();
      reactionPanel.setAttribute('hidden', '');
    });
  });

  commentToggle.addEventListener('click', () => {
    const isHidden = commentsSection.hasAttribute('hidden');
    if (isHidden) {
      commentsSection.removeAttribute('hidden');
      commentInput.focus();
    } else {
      commentsSection.setAttribute('hidden', '');
    }
  });

  commentForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = commentInput.value.trim();
    if (!text) return;

    const li = document.createElement('li');
    li.innerHTML = `<strong>আপনি:</strong> ${text}`;
    commentList.appendChild(li);

    totalComments += 1;
    updateCommentsText();
    commentInput.value = '';
  });

  updateLikesText();
  updateCommentsText();
});

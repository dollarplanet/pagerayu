-- CreateTable
CREATE TABLE "access_group" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "access" TEXT NOT NULL,
    "groups" TEXT[],

    CONSTRAINT "access_group_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "event_active" (
    "id" BIGINT NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expired_at" TIMESTAMPTZ(6),
    "seller" UUID NOT NULL,
    "challenge" SMALLINT NOT NULL,
    "challenge_remain" SMALLINT NOT NULL,

    CONSTRAINT "event_active_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "event_disable" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expired_at" TIMESTAMPTZ(6),
    "seller" UUID,
    "challenge" SMALLINT NOT NULL,
    "finished_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "is_success" BOOLEAN,

    CONSTRAINT "inactive_event_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "invitation" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expired_checked" BOOLEAN DEFAULT false,
    "man" TEXT,
    "woman" TEXT,
    "status" SMALLINT NOT NULL DEFAULT 1,
    "theme_id" BIGINT NOT NULL,
    "url" TEXT NOT NULL,
    "creator" UUID NOT NULL DEFAULT '20abf701-eb58-4d25-9e7c-277228ce6159'::uuid,
    "expired_at" TIMESTAMPTZ(6),
    "trashed_at" TIMESTAMPTZ(6),
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "inv_detail_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "invitation_detail" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "contract_address" TEXT,
    "reception_address" TEXT,
    "inv_id" BIGINT NOT NULL,
    "contract_latitude" DOUBLE PRECISION,
    "contract_longitude" DOUBLE PRECISION,
    "reception_latitude" DOUBLE PRECISION,
    "reception_longitude" DOUBLE PRECISION,
    "music" TEXT,
    "video" TEXT,
    "man_nickname" TEXT,
    "man_mother" TEXT,
    "man_father" TEXT,
    "woman_nickname" TEXT,
    "woman_mother" TEXT,
    "woman_father" TEXT,
    "ladies_first" BOOLEAN DEFAULT false,
    "gift_sentence" TEXT,
    "opening_sentence" TEXT,
    "greeting_warning" TEXT,
    "quote" TEXT,
    "contract_title" TEXT,
    "envelope_title" TEXT,
    "upper_title" TEXT,
    "gift_title" TEXT,
    "greeting_title" TEXT,
    "reception_title" TEXT,
    "story_title" TEXT,
    "closing_sentence" TEXT,
    "contract_at" TIMESTAMPTZ(6),
    "reception_at" TIMESTAMPTZ(6),
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "inv_info_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "invitation_gift" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "inv_id" BIGINT NOT NULL,
    "account_name" TEXT,
    "account_number" TEXT,
    "payment_id" BIGINT NOT NULL,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "inv_gift_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "invitation_greeting" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "writer" TEXT,
    "description" TEXT,
    "present" BOOLEAN DEFAULT true,
    "inv_id" BIGINT NOT NULL,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "greeting_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "invitation_story" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "inv_id" BIGINT NOT NULL,
    "description" TEXT,
    "title" TEXT,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "story_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "invoice_fail" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "items" JSON,
    "price" BIGINT,
    "method" TEXT,
    "expired_at" TIMESTAMPTZ(6),
    "reason" TEXT,
    "creator" UUID,
    "external_id" TEXT,
    "url" TEXT,
    "invoice_id" TEXT,
    "customer" TEXT NOT NULL,

    CONSTRAINT "fail_transaction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "invoice_pending" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "items" JSON,
    "price" BIGINT,
    "expired_at" TIMESTAMPTZ(6),
    "creator" UUID NOT NULL,
    "external_id" TEXT NOT NULL,
    "url" TEXT,
    "invoice_id" TEXT,
    "customer" TEXT NOT NULL,

    CONSTRAINT "pending_transaction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "invoice_success" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "items" JSON,
    "price" BIGINT,
    "method" TEXT,
    "expired_at" TIMESTAMPTZ(6),
    "paid_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "creator" UUID,
    "voucher_id" BIGINT,
    "external_id" TEXT,
    "url" TEXT,
    "invoice_id" TEXT,
    "customer" TEXT NOT NULL,
    "paid_amount" BIGINT,
    "channel" TEXT,

    CONSTRAINT "success_transaction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "log" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "message" TEXT,

    CONSTRAINT "log_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "message" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "title" TEXT,
    "description" TEXT,
    "expired_at" TIMESTAMPTZ(6),
    "target" UUID NOT NULL,
    "read" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "message_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payment" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "payment_name" TEXT,
    "payment_logo" TEXT,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "payment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "theme" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "name" TEXT,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "template_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "theme_asset" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "bg" TEXT,
    "decor_1" TEXT,
    "decor_2" TEXT,
    "decor_3" TEXT,
    "decor_4" TEXT,
    "decor_5" TEXT,
    "divider" TEXT,
    "frame" TEXT,
    "theme_id" BIGINT NOT NULL,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "template_asset_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "theme_template" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "gift_sentence" TEXT,
    "opening_sentence" TEXT,
    "greeting_warning" TEXT,
    "quote" TEXT,
    "contract_title" TEXT,
    "envelope_title" TEXT,
    "upper_title" TEXT,
    "gift_title" TEXT,
    "greeting_title" TEXT,
    "reception_title" TEXT,
    "story_title" TEXT,
    "closing_sentence" TEXT,
    "theme_id" BIGINT NOT NULL,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "theme_template_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "voucher_active" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "seller" UUID NOT NULL,
    "event_id" BIGINT,

    CONSTRAINT "active_voucher_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "voucher_disable" (
    "id" BIGSERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "seller" UUID,
    "reason" TEXT,
    "event_id" BIGINT,
    "claimed" BOOLEAN,

    CONSTRAINT "inactive_voucher_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "event_active_seller_key" ON "event_active"("seller");

-- CreateIndex
CREATE UNIQUE INDEX "inv_detail_url_key" ON "invitation"("url");

-- CreateIndex
CREATE UNIQUE INDEX "pending_transaction_creator_key" ON "invoice_pending"("creator");

-- CreateIndex
CREATE UNIQUE INDEX "pending_transaction_external_id_key" ON "invoice_pending"("external_id");

-- CreateIndex
CREATE UNIQUE INDEX "voucher_active_seller_key" ON "voucher_active"("seller");

-- AddForeignKey
ALTER TABLE "invitation" ADD CONSTRAINT "invitation_theme_id_theme_id_fk" FOREIGN KEY ("theme_id") REFERENCES "theme"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "invitation_detail" ADD CONSTRAINT "invitation_detail_inv_id_invitation_id_fk" FOREIGN KEY ("inv_id") REFERENCES "invitation"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "invitation_gift" ADD CONSTRAINT "invitation_gift_inv_id_invitation_id_fk" FOREIGN KEY ("inv_id") REFERENCES "invitation"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "invitation_gift" ADD CONSTRAINT "invitation_gift_payment_id_payment_id_fk" FOREIGN KEY ("payment_id") REFERENCES "payment"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "invitation_greeting" ADD CONSTRAINT "invitation_greeting_inv_id_invitation_id_fk" FOREIGN KEY ("inv_id") REFERENCES "invitation"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "invitation_story" ADD CONSTRAINT "invitation_story_inv_id_invitation_id_fk" FOREIGN KEY ("inv_id") REFERENCES "invitation"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "invoice_success" ADD CONSTRAINT "invoice_success_voucher_id_voucher_disable_id_fk" FOREIGN KEY ("voucher_id") REFERENCES "voucher_disable"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "theme_asset" ADD CONSTRAINT "theme_asset_theme_id_theme_id_fk" FOREIGN KEY ("theme_id") REFERENCES "theme"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "theme_template" ADD CONSTRAINT "theme_template_theme_id_theme_id_fk" FOREIGN KEY ("theme_id") REFERENCES "theme"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "voucher_active" ADD CONSTRAINT "voucher_active_event_id_event_disable_id_fk" FOREIGN KEY ("event_id") REFERENCES "event_disable"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "voucher_disable" ADD CONSTRAINT "voucher_disable_event_id_event_disable_id_fk" FOREIGN KEY ("event_id") REFERENCES "event_disable"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;
